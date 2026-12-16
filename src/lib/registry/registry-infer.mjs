import { readFile, stat } from 'node:fs/promises';
import { builtinModules } from 'node:module';
import path from 'node:path';
import { parse } from '@babel/parser';
import { VISITOR_KEYS } from '@babel/types';
import { coerceRegistryPath, isAssumedConsumerSrcPath } from './registry-paths.mjs';

export function buildRegistryCatalog(registry) {
  const pathToOwner = new Map();
  const paths = new Set();
  for (const item of registry.items ?? []) {
    for (const file of item.files ?? []) {
      const relative = coerceRegistryPath(file);
      paths.add(relative);
      pathToOwner.set(relative, item.name);
    }
  }
  return { pathToOwner, paths };
}

export function srcRelativePath(root, absolute) {
  const relative = path.relative(root, absolute).split(path.sep).join('/');
  return relative.startsWith('src/') ? relative : null;
}

/** Project src alias (`@/…`) or relative path — not an npm package specifier. */
export function isSrcAliasImport(specifier) {
  return specifier.startsWith('@/') || specifier.startsWith('.');
}

/** npm package name from `pkg`, `@scope/pkg`, or `@scope/pkg/subpath` import strings. */
export function packageName(specifier) {
  if (isSrcAliasImport(specifier)) return null;
  if (specifier.startsWith('@')) {
    const match = specifier.match(/^(@[^/]+\/[^/@]+)/);
    return match ? match[1] : specifier.split('/')[0];
  }
  return specifier.split(/[/ @]/)[0];
}

async function resolveImport(base) {
  for (const candidate of [
    base,
    ...['.ts', '.tsx', '.js', '.jsx', '/index.ts', '/index.tsx'].map((ext) => base + ext),
  ]) {
    if (
      await stat(candidate)
        .then((info) => info.isFile())
        .catch(() => false)
    )
      return candidate;
  }
}

export function collectImportSpecifiers(sourceText, filePath = 'file.tsx') {
  const source = parse(sourceText, {
    sourceType: 'unambiguous',
    sourceFilename: filePath,
    plugins: /\.[jt]sx$/.test(filePath) ? ['typescript', 'jsx'] : ['typescript'],
    createImportExpressions: true,
    attachComment: false,
  });
  const imports = [];

  function visit(node) {
    if (!node) return;

    let specifier;
    switch (node.type) {
      case 'ImportDeclaration':
      case 'ExportNamedDeclaration':
      case 'ExportAllDeclaration':
      case 'ImportExpression':
        specifier = node.source;
        break;
      case 'CallExpression':
        if (node.callee.type === 'Identifier' && node.callee.name === 'require') {
          specifier = node.arguments[0];
        }
        break;
    }

    if (specifier?.type === 'StringLiteral') imports.push(specifier.value);

    for (const key of VISITOR_KEYS[node.type] ?? []) {
      const child = node[key];
      if (Array.isArray(child)) child.forEach(visit);
      else visit(child);
    }
  }

  visit(source);
  return imports;
}

function semverForPackage(packageJson, name) {
  const deps = { ...packageJson.dependencies, ...packageJson.devDependencies };
  const version = deps[name];
  return version ? `${name}@${version}` : name;
}

function isBuiltinOrReact(specifier, name) {
  return (
    ['react', 'react-dom'].includes(name) ||
    specifier.startsWith('node:') ||
    builtinModules.includes(specifier)
  );
}

export function normalizeNpmDependencyList(deps) {
  if (!deps?.length) return deps;
  const entries = [...deps];
  return entries
    .filter((entry) => {
      const name = packageName(entry) ?? entry;
      const hasVersion = entry.length > name.length && entry[name.length] === '@';
      if (hasVersion) return true;
      return !entries.some(
        (other) =>
          other !== entry &&
          packageName(other) === name &&
          other.length > name.length &&
          other[name.length] === '@',
      );
    })
    .sort();
}

async function scanItemImports(root, item, { registry, packageJson, validate }) {
  const { pathToOwner, paths: registeredPaths } = buildRegistryCatalog(registry);
  const filePaths = (item.files ?? []).map(coerceRegistryPath);
  const itemFiles = new Set(filePaths.map((filePath) => path.resolve(root, filePath)));
  const registryLibraryDeps = new Set();
  const importedRegisteredPaths = new Set();
  const npmDeps = new Set();
  const errors = [];
  const workspacePackages = validate
    ? new Set(
        Object.keys({
          ...(packageJson.dependencies ?? {}),
          ...(packageJson.devDependencies ?? {}),
        }),
      )
    : null;

  const importsByFile = await Promise.all(
    filePaths
      .filter((filePath) => /\.[cm]?[jt]sx?$/.test(filePath))
      .map(async (filePath) => {
        const absolute = path.resolve(root, filePath);
        const source = await readFile(absolute, 'utf8').catch(() => null);
        const imports = await Promise.all(
          (source === null ? [] : collectImportSpecifiers(source, filePath)).map(
            async (specifier) => {
              if (!isSrcAliasImport(specifier)) return { specifier, resolved: null };
              const base = specifier.startsWith('@/')
                ? path.join(root, 'src', specifier.slice(2))
                : path.resolve(path.dirname(absolute), specifier);
              return { specifier, resolved: await resolveImport(base) };
            },
          ),
        );
        return { filePath, imports };
      }),
  );

  for (const { filePath, imports } of importsByFile) {
    for (const { specifier, resolved } of imports) {
      if (isSrcAliasImport(specifier)) {
        if (!resolved) {
          if (validate) {
            errors.push(`${item.name}: missing import ${specifier} in ${filePath}`);
          }
          continue;
        }
        if (itemFiles.has(resolved)) continue;
        const relative = srcRelativePath(root, resolved);
        if (isAssumedConsumerSrcPath(relative)) continue;
        if (validate) {
          if (relative && pathToOwner.has(relative)) continue;
          errors.push(
            `${item.name}: ${specifier} must be included in files or supplied by registryDependencies.`,
          );
          continue;
        }
        if (!relative || !registeredPaths.has(relative)) continue;
        importedRegisteredPaths.add(relative);
        const owner = pathToOwner.get(relative);
        if (owner && owner !== item.name) registryLibraryDeps.add(owner);
        continue;
      }
      const name = packageName(specifier);
      if (!name || isBuiltinOrReact(specifier, name)) continue;
      if (validate) {
        if (!workspacePackages.has(name)) {
          errors.push(
            `${item.name}: undeclared package "${name}" imported by ${filePath}; add it to package.json.`,
          );
        }
        continue;
      }
      npmDeps.add(semverForPackage(packageJson, name));
    }
  }

  return { registryLibraryDeps, npmDeps, importedRegisteredPaths, errors };
}

export async function analyzeItemImports(root, item, { registry, packageJson }) {
  const { registryLibraryDeps, npmDeps, importedRegisteredPaths } = await scanItemImports(
    root,
    item,
    { registry, packageJson, validate: false },
  );
  return { registryLibraryDeps, npmDeps, importedRegisteredPaths };
}

export async function validateItemImportIssues(root, item, { registry, packageJson }) {
  const { errors } = await scanItemImports(root, item, { registry, packageJson, validate: true });
  return errors;
}

import { readdir, readFile, realpath } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Ajv from 'ajv';
import {
  expandRegistryForSchema,
  inferNpmDependenciesForItem,
} from '../src/lib/registry/registry-format.mjs';
import { validateItemImportIssues } from '../src/lib/registry/registry-infer.mjs';
import { coerceRegistryPath } from '../src/lib/registry/registry-paths.mjs';
import {
  collectDocsSyncIssues,
  listComponentMdxSlugs,
  listLibraryFolderSources,
  parseFrontmatter,
  readComponentsMeta,
} from './project-docs.mjs';

export const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const ajv = new Ajv({ allErrors: true, strict: false });
// The published schemas use HTTPS; draft-07's canonical meta-schema ID uses HTTP.
ajv.addMetaSchema(
  ajv.getSchema('http://json-schema.org/draft-07/schema').schema,
  'https://json-schema.org/draft-07/schema',
);
for (const name of ['registry-item', 'registry']) {
  ajv.addSchema(
    JSON.parse(await readFile(new URL(`./schemas/${name}.json`, import.meta.url), 'utf8')),
  );
}
const validateSchema = ajv.getSchema('https://ui.shadcn.com/schema/registry.json');

async function sourceFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true }).catch((error) => {
    if (error.code === 'ENOENT') return [];
    throw error;
  });
  const files = await Promise.all(
    entries.map((entry) =>
      entry.isDirectory()
        ? sourceFiles(path.join(directory, entry.name))
        : [path.join(directory, entry.name)],
    ),
  );
  return files.flat().filter((file) => file.endsWith('.tsx'));
}

async function expandRegisteredFiles(root, registry, registeredFiles) {
  for (const item of registry.items ?? []) {
    const folderSources = await listLibraryFolderSources(root, item.name);
    if (!folderSources.length) continue;
    for (const relative of folderSources) {
      registeredFiles.add(path.resolve(root, relative));
    }
  }
}

async function validateDocsSync(root, registry, errors) {
  const meta = await readComponentsMeta(root).catch((error) => {
    if (error.code === 'ENOENT') {
      errors.push('Missing content/docs/components/meta.json.');
      return { pages: [] };
    }
    throw error;
  });
  const mdxSlugs = await listComponentMdxSlugs(root);
  const docsWithoutRegistry = new Set();
  for (const slug of mdxSlugs) {
    const source = await readFile(path.join(root, `content/docs/components/${slug}.mdx`), 'utf8');
    const frontmatter = parseFrontmatter(source);
    if (frontmatter.registry === 'false' || frontmatter.registry === false) {
      docsWithoutRegistry.add(slug);
    }
  }
  errors.push(...collectDocsSyncIssues({ registry, meta, mdxSlugs, docsWithoutRegistry }));
}

export async function validateRegistry(root = projectRoot) {
  root = await realpath(root);
  const registry = JSON.parse(await readFile(path.join(root, 'registry.json'), 'utf8'));
  const packageJson = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
  const errors = [];
  if (!validateSchema(expandRegistryForSchema(registry))) {
    throw new Error(
      `Registry schema is invalid:\n${ajv.errorsText(validateSchema.errors, { separator: '\n' })}`,
    );
  }
  if (!registry.name || !registry.homepage)
    errors.push('The root registry needs a name and homepage.');
  try {
    if (!['http:', 'https:'].includes(new URL(registry.homepage).protocol)) throw new Error();
  } catch {
    errors.push('Registry homepage must be an HTTP(S) URL.');
  }
  if (registry.include)
    errors.push('This registry uses one manifest; declare items directly instead of include.');
  const registeredFiles = new Set();
  const names = new Set();

  for (const item of registry.items ?? []) {
    if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(item.name))
      errors.push(`Invalid component name: ${item.name}`);
    if (names.has(item.name)) errors.push(`Duplicate registry item: ${item.name}`);
    names.add(item.name);
    const filePaths = (item.files ?? []).map(coerceRegistryPath);
    errors.push(...(await validateItemImportIssues(root, item, { registry, packageJson })));
    if (item.registryDependencies !== undefined) {
      errors.push(
        `${item.name}: remove stored registryDependencies; library cross-refs belong in files[] only.`,
      );
    }
    const expectedDeps = await inferNpmDependenciesForItem(root, item, registry, packageJson);
    const actualDeps = item.dependencies ?? [];
    if (JSON.stringify(actualDeps) !== JSON.stringify(expectedDeps)) {
      errors.push(`${item.name}: dependencies are out of date; run bun run registry:sync --deps.`);
    }

    for (const filePath of filePaths) {
      const absolute = path.resolve(root, filePath);
      if (
        path.isAbsolute(filePath) ||
        !filePath.startsWith('src/') ||
        !absolute.startsWith(root + path.sep)
      ) {
        errors.push(`${item.name}: source path must be inside src/: ${filePath}`);
        continue;
      }
      registeredFiles.add(absolute);
      const actualPath = await realpath(absolute).catch(() => null);
      if (!actualPath?.startsWith(root + path.sep)) {
        errors.push(`${item.name}: missing source file or external symlink: ${filePath}`);
      }
    }
  }
  await expandRegisteredFiles(root, registry, registeredFiles);
  for (const file of await sourceFiles(path.join(root, 'src/components/library'))) {
    const relative = path.relative(root, file).split(path.sep).join('/');
    if (/\/examples\//.test(relative)) continue;
    if (relative.startsWith('src/components/library/recipes/')) continue;
    if (!registeredFiles.has(file)) errors.push(`Unregistered library component: ${relative}`);
  }
  await validateDocsSync(root, registry, errors);
  if (errors.length) throw new Error(`Registry validation failed:\n- ${errors.join('\n- ')}`);
  return registry;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const registry = await validateRegistry();
    console.log(`Registry valid: ${registry.items.length} item(s).`);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

import { randomUUID } from 'node:crypto';
import { lstat, mkdir, readFile, rename, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { libraryComponentPaths, titleFromSlug } from './project-docs.mjs';
import { projectRoot, validateRegistry } from './registry-validate.mjs';

const formatJson = (value) => `${JSON.stringify(value, null, 2)}\n`;

export function pathsForComponent(name) {
  const paths = libraryComponentPaths(name);
  return {
    componentPath: paths.folderEntry,
    examplePath: paths.exampleDemo,
    docsPath: paths.docs,
    metaPath: paths.meta,
    importRoot: `@/components/library/${name}`,
    exampleImport: `@/components/library/${name}/examples/demo`,
  };
}

export async function addComponent(name, { root = projectRoot, dryRun = false } = {}) {
  if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(name ?? '')) {
    throw new Error('Use a lowercase kebab-case name, for example: input or alert-dialog.');
  }
  const registry = await validateRegistry(root);
  const { componentPath, examplePath, docsPath, metaPath, importRoot, exampleImport } =
    pathsForComponent(name);
  const registryPath = path.join(root, 'registry.json');
  const meta = JSON.parse(await readFile(path.join(root, metaPath), 'utf8'));
  if (!Array.isArray(meta.pages))
    throw new Error('Component sidebar meta.json must contain a pages array.');
  if (registry.items.some((item) => item.name === name) || meta.pages.includes(name)) {
    throw new Error(`Component "${name}" is already registered. No files changed.`);
  }
  const componentName = name
    .split('-')
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join('');
  const title = titleFromSlug(name);
  const files = new Map([
    [
      componentPath,
      `import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export type ${componentName}Props = ComponentProps<'div'>;

// Replace this starter markup with the component's intended semantics and behavior.
export function ${componentName}({ className, ...props }: ${componentName}Props) {
  return (
    <div
      data-slot="${name}"
      className={cn('rounded-lg border border-border bg-background p-4 text-foreground', className)}
      {...props}
    />
  );
}
`,
    ],
    [
      examplePath,
      `import { ${componentName} } from '${importRoot}';

export function ${componentName}Demo() {
  return <${componentName}>${title} example</${componentName}>;
}
`,
    ],
    [
      docsPath,
      `---
title: ${title}
description: ${title} component.
---

import { ExamplePreview } from '@/components/preview/example-preview';
import { ExampleSource } from '@/components/preview/example-source';
import { ${componentName}Demo } from '${exampleImport}';

<ExamplePreview name="${title}" installation={<ComponentSetup name="${name}" />} examples={[
      {
        id: 'default', title: 'Default', description: '${title} starter example.',
        preview: <${componentName}Demo />,
        code: <ExampleSource file="${examplePath}" />,
      },
    ]}>
    <div className="component-detail">

## What it is

${title} component starter. Implement behavior, parts, and accessibility, then complete the Purpose, Parts & Composition, API & Props, Theming, Motion & Accessibility, and Guidance for Coding Agents sections.

</div>
</ExamplePreview>
`,
    ],
  ]);
  for (const relative of files.keys()) {
    if (
      await lstat(path.join(root, relative))
        .then(() => true)
        .catch((error) => {
          if (error.code === 'ENOENT') return false;
          throw error;
        })
    )
      throw new Error(`Refusing to overwrite ${relative}. No files changed.`);
  }
  registry.items.push({
    name,
    description: `${title} component.`,
    files: [componentPath],
  });
  meta.pages.push(name);
  const hasIndex = meta.pages.includes('index');
  const sortedPages = meta.pages
    .filter((page) => page !== 'index')
    .sort((a, b) => a.localeCompare(b));
  meta.pages = hasIndex ? ['index', ...sortedPages] : sortedPages;
  const plan = [...files.keys(), 'registry.json', metaPath];
  if (dryRun) return plan;

  const originals = new Map(
    await Promise.all(
      [registryPath, path.join(root, metaPath)].map(async (file) => [
        file,
        await readFile(file, 'utf8'),
      ]),
    ),
  );
  const created = [];
  const updated = [];
  async function update(file, content) {
    const temp = `${file}.${randomUUID()}.tmp`;
    let ownsTemp = false;
    try {
      await writeFile(temp, content, { flag: 'wx' });
      ownsTemp = true;
      await rename(temp, file);
      updated.push(file);
    } finally {
      if (ownsTemp)
        await unlink(temp).catch((error) => {
          if (error.code !== 'ENOENT') throw error;
        });
    }
  }
  try {
    for (const [relative, content] of files) {
      const absolute = path.join(root, relative);
      await mkdir(path.dirname(absolute), { recursive: true });
      await writeFile(absolute, content, { flag: 'wx' });
      created.push(absolute);
    }
    await update(registryPath, formatJson(registry));
    await update(path.join(root, metaPath), formatJson(meta));
    await validateRegistry(root);
  } catch (error) {
    for (const file of updated) await writeFile(file, originals.get(file));
    for (const file of created) await unlink(file);
    throw error;
  }
  return plan;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  if (args.includes('--help') || args.includes('-h')) {
    console.log('Usage: bun run component:add <kebab-case-name> [--dry-run]');
  } else {
    try {
      const names = args.filter((arg) => !arg.startsWith('--'));
      if (names.length !== 1 || args.some((arg) => arg.startsWith('--') && arg !== '--dry-run')) {
        throw new Error('Usage: bun run component:add <kebab-case-name> [--dry-run]');
      }
      const dryRun = args.includes('--dry-run');
      const files = await addComponent(names[0], { dryRun });
      console.log(
        `${dryRun ? 'Would create/update' : 'Created/updated'}:\n${files.map((file) => `  ${file}`).join('\n')}`,
      );
      if (!dryRun) {
        console.log(
          'Edit src/components/library/<name>/ (including examples/), then run bun run dev to preview docs.',
        );
      }
    } catch (error) {
      console.error(error.message);
      process.exitCode = 1;
    }
  }
}

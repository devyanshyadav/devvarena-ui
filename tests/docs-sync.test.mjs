import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { syncMeta, syncRegistryFiles } from '../scripts/docs-sync.mjs';
import { buildMetaPages, mergeRegistryFolderFiles } from '../scripts/project-docs.mjs';
import { mergeRegistryImportedFiles } from '../scripts/registry-imports.mjs';
import { validateRegistry } from '../scripts/registry-validate.mjs';

async function fixture(t) {
  const root = await mkdtemp(path.join(os.tmpdir(), 'docs-sync-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(path.join(root, 'src/lib'), { recursive: true });
  await mkdir(path.join(root, 'content/docs/components'), { recursive: true });
  await writeFile(
    path.join(root, 'package.json'),
    JSON.stringify({ name: 'test', dependencies: {}, devDependencies: {} }),
  );
  await writeFile(
    path.join(root, 'registry.json'),
    JSON.stringify({
      name: 'test',
      homepage: 'http://localhost:3000',
      items: [
        {
          name: 'alpha',
          files: ['src/components/library/alpha/index.tsx'],
        },
        {
          name: 'button',
          files: ['src/components/library/button/index.tsx'],
        },
      ],
    }),
  );
  await writeFile(
    path.join(root, 'content/docs/components/meta.json'),
    JSON.stringify({ title: 'Components', pages: ['index', 'button'] }),
  );
  await writeFile(path.join(root, 'content/docs/components/index.mdx'), '---\ntitle: Index\n---\n');
  await writeFile(path.join(root, 'content/docs/components/alpha.mdx'), '---\ntitle: Alpha\n---\n');
  await writeFile(
    path.join(root, 'content/docs/components/button.mdx'),
    '---\ntitle: Button\n---\n',
  );
  await writeFile(
    path.join(root, 'src/lib/utils.ts'),
    'export function cn(...a) { return a.join(" "); }\n',
  );
  await mkdir(path.join(root, 'src/components/library/alpha'), { recursive: true });
  await writeFile(
    path.join(root, 'src/components/library/alpha/index.tsx'),
    "import { cn } from '@/lib/utils';\nexport function Alpha() { return <div className={cn('a')} />; }\n",
  );
  await writeFile(
    path.join(root, 'src/components/library/alpha/parts.tsx'),
    'export function AlphaPart() { return null; }\n',
  );
  await mkdir(path.join(root, 'src/components/library/button'), { recursive: true });
  await writeFile(
    path.join(root, 'src/components/library/button/index.tsx'),
    "import { cn } from '@/lib/utils';\nexport function Button() { return <button className={cn('b')} />; }\n",
  );
  return root;
}

test('buildMetaPages sorts documented registry items alphabetically after index', () => {
  const pages = buildMetaPages(
    { pages: ['index', 'button'] },
    { items: [{ name: 'alpha' }, { name: 'button' }] },
    ['index', 'alpha', 'button'],
  );
  assert.deepEqual(pages, ['index', 'alpha', 'button']);
});

test('syncMeta writes missing pages and registry:sync adds folder files', async (t) => {
  const root = await fixture(t);
  const meta = await syncMeta({ root });
  assert.equal(meta.changed, true);
  const metaJson = JSON.parse(
    await readFile(path.join(root, 'content/docs/components/meta.json'), 'utf8'),
  );
  assert.deepEqual(metaJson.pages, ['index', 'alpha', 'button']);

  const registry = await syncRegistryFiles({ root });
  assert.equal(registry.changed, true);
  const item = JSON.parse(await readFile(path.join(root, 'registry.json'), 'utf8')).items.find(
    (entry) => entry.name === 'alpha',
  );
  assert.equal(item.files.length, 2);
  await validateRegistry(root);
});

test('mergeRegistryImportedFiles appends catalogued sources referenced by @/ imports', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'registry-hooks-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(path.join(root, 'src/hooks'), { recursive: true });
  await mkdir(path.join(root, 'src/components/library/popover'), { recursive: true });
  await writeFile(
    path.join(root, 'package.json'),
    JSON.stringify({ name: 'test', dependencies: {}, devDependencies: {} }),
  );
  await writeFile(
    path.join(root, 'src/hooks/use-sliding-highlight.ts'),
    'export function useSlidingHighlight() {}\n',
  );
  await writeFile(
    path.join(root, 'src/components/library/popover/index.tsx'),
    "import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';\nexport {}\n",
  );
  const registry = {
    items: [
      {
        name: 'popover',
        files: ['src/components/library/popover/index.tsx'],
      },
      {
        name: 'use-sliding-highlight',
        type: 'registry:hook',
        files: ['src/hooks/use-sliding-highlight.ts'],
      },
    ],
  };
  const packageJson = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
  const updated = await mergeRegistryImportedFiles({ root, registry, packageJson });
  assert.deepEqual(updated, ['popover']);
  assert.deepEqual(registry.items[0].files, [
    'src/components/library/popover/index.tsx',
    'src/hooks/use-sliding-highlight.ts',
  ]);
});

test('mergeRegistryFolderFiles preserves existing entries and puts the entry index first', () => {
  const item = {
    name: 'alpha',
    files: ['src/components/library/alpha/index.tsx'],
  };
  const next = mergeRegistryFolderFiles(item, [
    'src/components/library/alpha/parts.tsx',
    'src/components/library/alpha/index.tsx',
  ]);
  assert.equal(next.length, 2);
  assert.equal(next[0], 'src/components/library/alpha/index.tsx');
  assert.equal(next[1], 'src/components/library/alpha/parts.tsx');
});

import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { readExampleSource } from '../src/lib/docs/example-source.mjs';

async function fixture(t) {
  const root = await mkdtemp(path.join(os.tmpdir(), 'example-source-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(path.join(root, 'src/components/library/sample/examples'), { recursive: true });
  return root;
}

test('example code is read from the current source, including subsequent edits', async (t) => {
  const root = await fixture(t);
  const file = 'src/components/library/sample/examples/demo.tsx';
  const absolute = path.join(root, file);
  await mkdir(path.dirname(absolute), { recursive: true });
  await writeFile(absolute, 'export const Demo = () => <button>Before</button>;\n');
  assert.match(await readExampleSource({ file }, root), /Before/);
  await writeFile(absolute, 'export const Demo = () => <button>After</button>;\n');
  assert.match(await readExampleSource({ file }, root), /After/);
});

test('selected regions include shared imports and exclude other examples', async (t) => {
  const root = await fixture(t);
  const file = 'src/components/library/sample/examples/demo.tsx';
  await mkdir(path.join(root, path.dirname(file)), { recursive: true });
  await writeFile(
    path.join(root, file),
    `//#region imports
import { Button } from '@/components/ui/button';
//#endregion
//#region outline
export const Outline = () => <Button variant="outline">Edit</Button>;
//#endregion
//#region destructive
export const Destructive = () => <Button variant="destructive">Delete</Button>;
//#endregion
`,
  );
  const code = await readExampleSource({ file, region: 'outline' }, root);
  assert.match(code, /import \{ Button \}/);
  assert.match(code, /variant="outline"/);
  assert(!code.includes('Destructive'));
  assert(!code.includes('//#region'));
  await assert.rejects(
    readExampleSource({ file, region: 'missing' }, root),
    /Missing example region/,
  );
});

test('example snippets cannot read outside the examples directory', async (t) => {
  const root = await fixture(t);
  await writeFile(path.join(root, 'outside.tsx'), 'private content');
  await assert.rejects(
    readExampleSource({ file: 'outside.tsx' }, root),
    /src\/components\/library/,
  );
});

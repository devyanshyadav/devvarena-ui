import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { addComponent } from '../scripts/component-add.mjs';
import { validateRegistry } from '../scripts/registry-validate.mjs';

async function fixture(t) {
  const root = await mkdtemp(path.join(os.tmpdir(), 'component-scaffold-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const files = {
    'package.json': JSON.stringify({ name: 'test-library', dependencies: {}, devDependencies: {} }),
    'registry.json': JSON.stringify({
      name: 'test-library',
      homepage: 'http://localhost:3000',
      items: [
        {
          name: 'button',
          files: ['src/components/library/button/index.tsx'],
        },
      ],
    }),
    'content/docs/components/meta.json': JSON.stringify({ pages: ['index', 'button'] }),
    'content/docs/components/button.mdx': '---\ntitle: Button\n---\n',
    'src/lib/utils.ts': 'export function cn(...a) { return a.join(" "); }\n',
    'src/components/library/button/index.tsx':
      "import { cn } from '@/lib/utils';\nexport function Button() { return <button className={cn('px-4')}>Button</button>; }\n",
  };
  for (const [name, content] of Object.entries(files)) {
    const destination = path.join(root, name);
    await mkdir(path.dirname(destination), { recursive: true });
    await writeFile(destination, content);
  }
  return root;
}

async function readJson(file) {
  return JSON.parse(await readFile(file, 'utf8'));
}

test('scaffolds a kebab-case component, directly imported example, docs, registry, and navigation', async (t) => {
  const root = await fixture(t);
  const files = await addComponent('alert-dialog', { root });
  assert.equal(files.length, 5);
  const registry = await validateRegistry(root);
  const item = registry.items.find((entry) => entry.name === 'alert-dialog');
  assert.equal(item.files[0], 'src/components/library/alert-dialog/index.tsx');
  const docs = await readFile(path.join(root, 'content/docs/components/alert-dialog.mdx'), 'utf8');
  assert.match(
    docs,
    /import \{ AlertDialogDemo \} from '@\/components\/library\/alert-dialog\/examples\/demo'/,
  );
  assert.match(docs, /<ComponentSetup name="alert-dialog" \/>/);
  assert.match(docs, /<ExamplePreview name="Alert Dialog" installation=/);
  assert.match(docs, /<div className="component-detail">/);
  assert.match(
    docs,
    /<ExampleSource file="src\/components\/library\/alert-dialog\/examples\/demo.tsx"/,
  );
  assert.doesNotMatch(docs, /value="Add component"/);
  const meta = await readJson(path.join(root, 'content/docs/components/meta.json'));
  assert.equal(meta.pages.filter((name) => name === 'alert-dialog').length, 1);
});

test('dry run does not create files or update metadata', async (t) => {
  const root = await fixture(t);
  const before = await readFile(path.join(root, 'registry.json'), 'utf8');
  assert.equal((await addComponent('input', { root, dryRun: true })).length, 5);
  assert.equal(await readFile(path.join(root, 'registry.json'), 'utf8'), before);
  await assert.rejects(readFile(path.join(root, 'src/components/library/input/index.tsx')), {
    code: 'ENOENT',
  });
});

test('duplicate and invalid names leave existing files untouched', async (t) => {
  const root = await fixture(t);
  const before = await readFile(path.join(root, 'registry.json'), 'utf8');
  await assert.rejects(addComponent('button', { root }), /already registered/);
  for (const name of ['../escape', 'BadName', 'two words', 'a--b', '']) {
    await assert.rejects(addComponent(name, { root }), /kebab-case/);
  }
  assert.equal(await readFile(path.join(root, 'registry.json'), 'utf8'), before);
});

test('an existing example is never overwritten or partially scaffolded', async (t) => {
  const root = await fixture(t);
  await mkdir(path.join(root, 'src/components/library/input/examples'), { recursive: true });
  const example = path.join(root, 'src/components/library/input/examples/demo.tsx');
  await writeFile(example, '// existing user code\n');
  await assert.rejects(addComponent('input', { root }), /Refusing to overwrite/);
  assert.equal(await readFile(example, 'utf8'), '// existing user code\n');
  await assert.rejects(readFile(path.join(root, 'src/components/library/input/index.tsx')), {
    code: 'ENOENT',
  });
});

test('validation rejects schema errors, missing files, duplicate items, and escaping paths', async (t) => {
  const root = await fixture(t);
  const file = path.join(root, 'registry.json');
  const original = await readJson(file);
  for (const [change, expected] of [
    [
      (registry) => {
        registry.items[0].type = 'not-a-registry-type';
      },
      /schema is invalid/,
    ],
    [
      (registry) => {
        registry.items[0].files[0] = 'src/missing.tsx';
      },
      /missing source file/,
    ],
    [
      (registry) => {
        registry.items.push(registry.items[0]);
      },
      /Duplicate registry item/,
    ],
    [
      (registry) => {
        registry.items[0].files[0] = '../outside.tsx';
      },
      /source path must be inside/,
    ],
  ]) {
    const registry = structuredClone(original);
    change(registry);
    await writeFile(file, JSON.stringify(registry));
    await assert.rejects(validateRegistry(root), expected);
  }
});

test('validation catches unregistered UI files and undeclared static and dynamic dependencies', async (t) => {
  const root = await fixture(t);
  const extra = path.join(root, 'src/components/library/unregistered/index.tsx');
  await mkdir(path.dirname(extra), { recursive: true });
  await writeFile(extra, 'export const Example = () => null;');
  await assert.rejects(validateRegistry(root), /Unregistered library component/);
  await rm(extra);
  const button = path.join(root, 'src/components/library/button/index.tsx');
  const original = await readFile(button, 'utf8');
  await writeFile(
    button,
    `import { motion } from 'motion/react';\n${original}\nconst lazy = import('@scope/example/client');`,
  );
  await assert.rejects(validateRegistry(root), (error) => {
    assert.match(error.message, /undeclared package "motion"/);
    assert.match(error.message, /undeclared package "@scope\/example"/);
    return true;
  });
});

test('validation requires local utility dependencies to be installable', async (t) => {
  const root = await fixture(t);
  const otherDir = path.join(root, 'src/components/library/other');
  await mkdir(otherDir, { recursive: true });
  await writeFile(path.join(otherDir, 'index.tsx'), 'export function Other() { return null; }\n');
  const button = path.join(root, 'src/components/library/button/index.tsx');
  await writeFile(
    button,
    `import { Other } from '@/components/library/other';\nexport function Button() { return <Other />; }\n`,
  );
  await assert.rejects(validateRegistry(root), /must be included in files or supplied/);
});

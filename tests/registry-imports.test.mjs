import assert from 'node:assert/strict';
import test from 'node:test';
import { pruneForeignLibraryFiles } from '../scripts/registry-imports.mjs';
import { normalizeNpmDependencyList } from '../src/lib/registry/registry-infer.mjs';

test('normalizeNpmDependencyList keeps versioned npm entries only', () => {
  assert.deepEqual(
    normalizeNpmDependencyList([
      'class-variance-authority',
      'class-variance-authority@^0.7.1',
      'cn',
      'cn@^0.5.0',
    ]),
    ['class-variance-authority@^0.7.1', 'cn@^0.5.0'],
  );
});

test('analyzeItemImports maps catalogued @/ imports to registry owners', async () => {
  const { analyzeItemImports } = await import('../src/lib/registry/registry-infer.mjs');
  const { mkdtemp, mkdir, writeFile, rm } = await import('node:fs/promises');
  const os = await import('node:os');
  const path = await import('node:path');
  const root = await mkdtemp(path.join(os.tmpdir(), 'registry-infer-'));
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
  try {
    await mkdir(path.join(root, 'src/components/library/popover'), { recursive: true });
    await mkdir(path.join(root, 'src/hooks'), { recursive: true });
    await writeFile(
      path.join(root, 'src/hooks/use-sliding-highlight.ts'),
      'export function useSlidingHighlight() {}\n',
    );
    await writeFile(
      path.join(root, 'src/components/library/popover/index.tsx'),
      "import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';\nexport {}\n",
    );
    const item = registry.items[0];
    const { registryLibraryDeps, importedRegisteredPaths } = await analyzeItemImports(root, item, {
      registry,
      packageJson: {},
    });
    assert.equal(registryLibraryDeps.has('use-sliding-highlight'), true);
    assert.equal(importedRegisteredPaths.has('src/hooks/use-sliding-highlight.ts'), true);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('analyzeItemImports records Base UI npm subpath imports', async () => {
  const { analyzeItemImports } = await import('../src/lib/registry/registry-infer.mjs');
  const { mkdtemp, mkdir, writeFile, rm } = await import('node:fs/promises');
  const os = await import('node:os');
  const path = await import('node:path');
  const root = await mkdtemp(path.join(os.tmpdir(), 'registry-npm-'));
  try {
    await mkdir(path.join(root, 'src/components/library/slider'), { recursive: true });
    await writeFile(
      path.join(root, 'src/components/library/slider/index.tsx'),
      "import { Slider } from '@base-ui/react/slider';\nexport {}\n",
    );
    const registry = {
      items: [{ name: 'slider', files: ['src/components/library/slider/index.tsx'] }],
    };
    const packageJson = { dependencies: { '@base-ui/react': '^1.9.0' } };
    const { npmDeps, importedRegisteredPaths } = await analyzeItemImports(root, registry.items[0], {
      registry,
      packageJson,
    });
    assert.deepEqual([...npmDeps], ['@base-ui/react@^1.9.0']);
    assert.equal(importedRegisteredPaths.size, 0);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('analyzeItemImports ignores assumed shadcn utils path', async () => {
  const { analyzeItemImports } = await import('../src/lib/registry/registry-infer.mjs');
  const { mkdtemp, mkdir, writeFile, rm } = await import('node:fs/promises');
  const os = await import('node:os');
  const path = await import('node:path');
  const root = await mkdtemp(path.join(os.tmpdir(), 'registry-assumed-'));
  try {
    await mkdir(path.join(root, 'src/lib'), { recursive: true });
    await mkdir(path.join(root, 'src/components/library/demo'), { recursive: true });
    await writeFile(path.join(root, 'src/lib/utils.ts'), 'export function cn() {}\n');
    await writeFile(
      path.join(root, 'src/components/library/demo/index.tsx'),
      "import { cn } from '@/lib/utils';\nexport {}\n",
    );
    const registry = {
      items: [{ name: 'demo', files: ['src/components/library/demo/index.tsx'] }],
    };
    const { registryLibraryDeps, importedRegisteredPaths } = await analyzeItemImports(
      root,
      registry.items[0],
      { registry, packageJson: {} },
    );
    assert.equal(registryLibraryDeps.size, 0);
    assert.equal(importedRegisteredPaths.size, 0);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('sortRegistryInstallFiles puts the item entry index before bundled dependencies', async () => {
  const { sortRegistryInstallFiles } = await import('../src/lib/registry/registry-format.mjs');
  const item = { name: 'date-picker' };
  const files = sortRegistryInstallFiles(item, [
    'src/components/library/button/index.tsx',
    'src/components/library/date-picker/index.tsx',
    'src/components/library/popover/index.tsx',
    'src/hooks/use-sliding-highlight.ts',
  ]);
  assert.equal(files[0], 'src/components/library/date-picker/index.tsx');
});

test('pruneForeignLibraryFiles drops other library index bundles', () => {
  const item = {
    name: 'card',
    files: ['src/components/library/card/index.tsx', 'src/components/library/badge/index.tsx'],
  };
  pruneForeignLibraryFiles(item);
  assert.equal(item.files.length, 1);
  assert.equal(item.files[0], 'src/components/library/card/index.tsx');
});

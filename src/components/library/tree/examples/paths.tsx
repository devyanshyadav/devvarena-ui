'use client';

import { Tree } from '@/components/library/tree';

const paths = [
  'docs/overview.md',
  'docs/guides/theming.md',
  'docs/guides/forms.md',
  'package.json',
];

export function TreePathsDemo() {
  return (
    <Tree aria-label="Documentation files" size="sm" className="w-full max-w-xs" paths={paths} />
  );
}

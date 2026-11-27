import 'server-only';

import { ServerCodeBlock } from 'fumadocs-ui/components/codeblock.rsc';
import { readExampleSource } from '@/lib/docs/example-source.mjs';

export async function ExampleSource({ file, region }: { file: string; region?: string }) {
  const code = await readExampleSource({ file, region });
  return <ServerCodeBlock engine="oniguruma" lang="tsx" code={code} />;
}

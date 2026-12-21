'use client';

import { ApiQuickstart, type ApiQuickstartProps } from '@/components/library/api-quickstart';

const commands = {
  npm: 'npm install dotenv',
  bun: 'bun add dotenv',
  yarn: 'yarn add dotenv',
  pnpm: 'pnpm add dotenv',
} satisfies ApiQuickstartProps['commands'];

const snippet = {
  filename: 'api.server.ts',
  language: 'typescript',
  code: `import 'dotenv/config';

const key = process.env.EXAMPLE_API_KEY;

if (!key) {
  throw new Error('Set EXAMPLE_API_KEY before running the app.');
}

export const headers = {
  Authorization: \`Bearer \${key}\`,
};`,
} satisfies ApiQuickstartProps['snippet'];

function ApiQuickstartDemo() {
  return (
    <ApiQuickstart
      apiKey="demo_key_not_a_real_credential"
      environmentVariable="EXAMPLE_API_KEY"
      commands={commands}
      snippet={snippet}
      className="max-w-xl"
    />
  );
}

export { ApiQuickstartDemo };

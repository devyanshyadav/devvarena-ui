import { ServerCodeBlock } from 'fumadocs-ui/components/codeblock.rsc';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import { getRegistryCatalog, siteUrl } from '@/lib/registry/registry';

export function ComponentInstall({ name }: { name: string }) {
  if (!getRegistryCatalog().items.some((item) => item.name === name)) {
    throw new Error(`Unknown registry component: ${name}`);
  }

  const url = new URL(`/api/r/${name}`, siteUrl).href;
  const commands = {
    bun: `bunx --bun shadcn@latest add ${url}`,
    npm: `npx shadcn@latest add ${url}`,
    pnpm: `pnpm dlx shadcn@latest add ${url}`,
    yarn: `yarn dlx shadcn@latest add ${url}`,
  };

  return (
    <Tabs items={Object.keys(commands)} groupId="component-install" persist>
      {Object.entries(commands).map(([manager, command]) => (
        <Tab key={manager} value={manager}>
          <ServerCodeBlock engine="oniguruma" lang="bash" code={command} />
        </Tab>
      ))}
    </Tabs>
  );
}

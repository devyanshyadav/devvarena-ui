'use client';

import { FileCode2, FileKey, Terminal } from 'lucide-react';
import { type ComponentProps, useId } from 'react';
import {
  Clipboard,
  ClipboardIcon,
  ClipboardLabel,
  ClipboardTrigger,
} from '@/components/library/clipboard';
import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from '@/components/library/code-block';
import { Label } from '@/components/library/label';
import {
  PasswordInput,
  PasswordInputControl,
  PasswordInputToggle,
} from '@/components/library/password-input';
import { Tabs, TabsList, TabsPanel, TabsTab, TabsViewport } from '@/components/library/tabs';
import { cn } from '@/lib/utils';

const packageManagers = [
  { id: 'npm', label: 'npm' },
  { id: 'bun', label: 'Bun' },
  { id: 'yarn', label: 'Yarn' },
  { id: 'pnpm', label: 'pnpm' },
] as const;

type PackageManager = (typeof packageManagers)[number]['id'];

type ApiQuickstartProps = Omit<ComponentProps<'section'>, 'children'> & {
  apiKey?: string | null;
  environmentVariable?: string;
  commands: Record<PackageManager, string>;
  snippet: {
    code: string;
    filename: string;
    language?: ComponentProps<typeof CodeBlockContent>['language'];
  };
};

function ApiKeyField({ value }: { value?: string | null }) {
  const keyId = useId();

  return (
    <div className="grid min-w-0 gap-2">
      <Label htmlFor={keyId}>API key</Label>
      <PasswordInput
        value={value ?? ''}
        readOnly
        autoComplete="off"
        size="lg"
        className="font-mono text-sm"
      >
        <PasswordInputControl id={keyId} placeholder="No API key available" />
        {value && (
          <>
            <PasswordInputToggle
              variant="secondary"
              size={'icon-sm'}
              aria-label="Show or hide API key"
            />
            <Clipboard value={value} className="shrink-0">
              <ClipboardTrigger size="sm" aria-label="Copy API key" className="font-sans">
                <ClipboardIcon />
                <ClipboardLabel />
              </ClipboardTrigger>
            </Clipboard>
          </>
        )}
      </PasswordInput>
    </div>
  );
}

function SetupSource({
  snippet,
  copyLabel = 'Copy setup snippet',
}: {
  snippet: ApiQuickstartProps['snippet'];
  copyLabel?: string;
}) {
  return (
    <>
      <CodeBlockHeader>
        <CodeBlockTitle className="me-auto">{snippet.filename}</CodeBlockTitle>
        <CodeBlockCopyButton code={snippet.code} aria-label={copyLabel} />
      </CodeBlockHeader>
      <CodeBlockContent code={snippet.code} language={snippet.language} lineNumbers={false} />
    </>
  );
}

function ApiQuickstart({
  apiKey,
  environmentVariable,
  commands,
  snippet,
  className,
  ...props
}: ApiQuickstartProps) {
  const hasEnvironment = Boolean(
    environmentVariable && /^[A-Za-z_][A-Za-z0-9_]*$/.test(environmentVariable),
  );
  return (
    <section
      aria-label="API quickstart"
      {...props}
      className={cn('grid w-full min-w-0 gap-2', className)}
    >
      <ApiKeyField key={apiKey ?? ''} value={apiKey} />

      <CodeBlock aria-label="Installation">
        <Tabs defaultValue="npm">
          <div className="relative flex min-w-0 flex-wrap items-center justify-between gap-x-2 px-1">
            <TabsList variant="underline" size="sm" aria-label="Package manager">
              {packageManagers.map(({ id, label }) => (
                <TabsTab key={id} value={id}>
                  {label}
                </TabsTab>
              ))}
            </TabsList>
            <span className="flex items-center gap-1.5 px-2 text-xs text-muted-foreground">
              <Terminal aria-hidden="true" className="size-3.5" />
              Terminal
            </span>
          </div>
          {packageManagers.map(({ id, label }) => (
            <TabsPanel key={id} value={id} className="flex min-w-0 items-center gap-2 px-2">
              <CodeBlockContent
                code={commands[id]}
                language="bash"
                lineNumbers={false}
                wrap
                className="min-w-0 flex-1 py-2 text-xs"
              />
              <CodeBlockCopyButton code={commands[id]} aria-label={`Copy ${label} command`} />
            </TabsPanel>
          ))}
        </Tabs>
      </CodeBlock>

      <CodeBlock aria-label="Setup files">
        {hasEnvironment ? (
          <Tabs defaultValue="setup">
            <TabsList size="sm" aria-label="Setup files" className="mx-1 my-1">
              <TabsTab value="setup">
                <FileCode2 aria-hidden="true" />
                Server setup
              </TabsTab>
              <TabsTab value="environment">
                <FileKey aria-hidden="true" />
                Environment
              </TabsTab>
            </TabsList>
            <TabsViewport slide>
              <TabsPanel value="setup">
                <SetupSource snippet={snippet} />
              </TabsPanel>
              <TabsPanel value="environment">
                <SetupSource
                  snippet={{ filename: '.env', code: `${environmentVariable}=` }}
                  copyLabel="Copy environment template"
                />
              </TabsPanel>
            </TabsViewport>
          </Tabs>
        ) : (
          <SetupSource snippet={snippet} />
        )}
      </CodeBlock>
    </section>
  );
}

export { ApiQuickstart, type ApiQuickstartProps };

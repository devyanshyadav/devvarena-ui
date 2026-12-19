'use client';

import { Fragment, useState } from 'react';
import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
} from '@/components/library/code-block';
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/components/library/collapsible';
import { Separator } from '@/components/library/separator';

type RegistryFile = {
  path: string;
  target?: string;
  content: string;
};

function codeLang(filePath: string): 'css' | 'json' | 'ts' | 'tsx' {
  if (filePath.endsWith('.css')) return 'css';
  if (filePath.endsWith('.json')) return 'json';
  if (filePath.endsWith('.ts') && !filePath.endsWith('.tsx')) return 'ts';
  return 'tsx';
}

export function ManualInstallFiles({ name }: { name: string }) {
  const [files, setFiles] = useState<RegistryFile[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function loadFiles() {
    if (files || loading) return;
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/r/${encodeURIComponent(name)}`);
      if (!response.ok) throw new Error(`Failed to load files (${response.status})`);
      const data = (await response.json()) as { files?: RegistryFile[] };
      setFiles(data.files ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load source files.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Collapsible
      variant="card"
      id={`install-manual-${name}`}
      onOpenChange={(open) => {
        if (open) void loadFiles();
      }}
      className="not-prose"
    >
      <CollapsibleTrigger className="w-full justify-between text-sm font-medium">
        Manual installation
      </CollapsibleTrigger>
      <CollapsiblePanel>
        {loading ? (
          <p className="m-0 py-2 text-xs text-muted-foreground">Loading source files…</p>
        ) : error ? (
          <p className="m-0 py-2 text-xs text-destructive">{error}</p>
        ) : files ? (
          <div className="component-install-manual-files space-y-4!">
            {files.map((file, index) => (
              <Fragment key={file.path}>
                <CodeBlock className='not-prose'>
                  <CodeBlockHeader>
                    <span className="min-w-0 truncate font-mono text-xs text-muted-foreground">
                      {file.target ?? file.path}
                    </span>
                    <CodeBlockCopyButton code={file.content} />
                  </CodeBlockHeader>
                  <CodeBlockContent code={file.content} language={codeLang(file.path)} />
                </CodeBlock>
              </Fragment>
            ))}
          </div>
        ) : null}
      </CollapsiblePanel>
    </Collapsible>
  );
}

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Clipboard, ClipboardLabel, ClipboardTrigger } from '@/components/library/clipboard';

const prompt = `Read and follow https://ui.devvarena.com/skills/devvarena-ui/SKILL.md.
Set up Devvarena UI in this app, install the seven starter components,
and save the skill and project guidance so future UI work follows it.
Preserve my existing theme and customized components. For future component
work, review all relevant examples before looking up additional UI SDK APIs.`;

const agents = ['claude', 'cursor', 'antigravity', 'codex'] as const;

function CopyAgentPrompt() {
  const [error, setError] = useState(false);
  return (
    <div className="relative w-full md:w-auto">
      <Clipboard
        value={prompt}
        className="block"
        onCopySuccess={() => setError(false)}
        onCopyError={() => setError(true)}
      >
        <ClipboardTrigger size="lg" variant="secondary" className="w-full gap-3 md:pl-3">
          <span aria-hidden="true" className="flex shrink-0 items-center gap-1.5">
            {agents.map((agent) => (
              <Image
                key={agent}
                src={`/agent-icons/${agent}.png`}
                alt=""
                width={18}
                height={18}
                className="size-[1.125rem] object-contain"
              />
            ))}
          </span>
          <span className="relative inline-grid justify-items-start">
            <span
              aria-hidden="true"
              className="invisible col-start-1 row-start-1 tabular-nums leading-normal"
            >
              Copy for agent
            </span>
            <span
              aria-hidden="true"
              className="invisible col-start-1 row-start-1 tabular-nums leading-normal"
            >
              Prompt copied!
            </span>
            <ClipboardLabel
              idle="Copy for agent"
              copied="Prompt copied!"
              error="Retry copy"
              className="absolute inset-0"
            />
          </span>
        </ClipboardTrigger>
        <span
          role="status"
          className={error ? 'mt-2 block text-xs text-muted-foreground' : 'sr-only'}
        >
          {error && (
            <Link href="/docs/getting-started" className="underline">
              Couldn’t copy. Open the setup prompt in the docs.
            </Link>
          )}
        </span>
      </Clipboard>
    </div>
  );
}

export { CopyAgentPrompt };

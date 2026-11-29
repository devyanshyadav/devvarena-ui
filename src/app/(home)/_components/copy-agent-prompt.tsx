'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/library/button';
import { ValueTransition } from '@/hooks/use-value-transition';

const prompt = `Read and follow https://ui.devvarena.com/skills/devvarena-ui/SKILL.md.
Set up Devvarena UI in this app, install the seven starter components,
and save the skill and project guidance so future UI work follows it.
Preserve my existing theme and customized components. For future component
work, review all relevant examples before looking up additional UI SDK APIs.`;

const agents = ['claude', 'cursor', 'antigravity', 'opencode'] as const;

function CopyAgentPrompt() {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const resetTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt);
      clearTimeout(resetTimer.current);
      setStatus('copied');
      resetTimer.current = setTimeout(() => setStatus('idle'), 2000);
    } catch {
      clearTimeout(resetTimer.current);
      setStatus('error');
    }
  }

  return (
    <div className="relative w-full md:w-auto">
      <Button
        size="lg"
        variant="secondary"
        className="w-full gap-3 md:pl-3"
        onClick={() => {
          void copyPrompt();
        }}
      >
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
          <ValueTransition
            className="absolute inset-0"
            value={status === 'copied' ? 'Prompt copied!' : 'Copy for agent'}
          />
        </span>
      </Button>
      <span
        role="status"
        className={status === 'error' ? 'mt-2 block text-xs text-muted-foreground' : 'sr-only'}
      >
        {status === 'copied' && 'Agent setup prompt copied to the clipboard.'}
        {status === 'error' && (
          <Link href="/docs/getting-started" className="underline">
            Couldn’t copy. Open the setup prompt in the docs.
          </Link>
        )}
      </span>
    </div>
  );
}

export { CopyAgentPrompt };

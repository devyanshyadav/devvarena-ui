'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Button } from '@/components/library/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/library/dropdown-menu';
import { DvCaretDown, DvCheck, DvCopy } from '@/components/library/dv-icons';
import { InputGroup, InputGroupItem } from '@/components/library/input-group';
import { ValueTransition } from '@/hooks/use-value-transition';

function CopyAgentGuidance({ markdown, agentPrompt }: { markdown: string; agentPrompt: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  return (
    <>
      <InputGroup size="sm" aria-label="Page actions">
        <InputGroupItem>
          <Button
            variant="outline"
            size="sm"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(markdown);
                setStatus('copied');
              } catch {
                setStatus('error');
              }
            }}
          >
            {status === 'copied' ? <DvCheck aria-hidden="true" /> : <DvCopy aria-hidden="true" />}
            <ValueTransition
              value={status === 'copied' ? 'Copied' : status === 'error' ? 'Retry copy' : 'Copy'}
            />
          </Button>
        </InputGroupItem>
        <InputGroupItem>
          <DropdownMenu size="sm">
            <DropdownMenuTrigger
              variant="outline"
              size="icon-sm"
              aria-label="Open page with an agent"
            >
              <DvCaretDown aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                render={
                  <a
                    href={`https://chatgpt.com/?${new URLSearchParams({ prompt: agentPrompt, hints: 'search' })}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <Image
                  width={16}
                  height={16}
                  src="/brand-icons/openai.svg"
                  alt=""
                  aria-hidden="true"
                  className="size-4 shrink-0 object-contain dark:invert"
                />
                Open in ChatGPT
              </DropdownMenuItem>
              <DropdownMenuItem
                render={
                  <a
                    href={`https://claude.ai/new?${new URLSearchParams({ q: agentPrompt })}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <Image
                  width={16}
                  height={16}
                  src="/agent-icons/claude.png"
                  alt=""
                  aria-hidden="true"
                  className="size-4 shrink-0 object-contain "
                />
                Open in Claude
              </DropdownMenuItem>
              <DropdownMenuItem
                render={
                  <a
                    href={`https://cursor.com/link/prompt?${new URLSearchParams({ text: agentPrompt })}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <Image
                  width={16}
                  height={16}
                  src="/agent-icons/cursor.png"
                  alt=""
                  aria-hidden="true"
                  className="size-4 shrink-0 object-contain "
                />
                Open in Cursor
              </DropdownMenuItem>
              <DropdownMenuItem
                render={
                  <a
                    href={`https://v0.app?${new URLSearchParams({ q: agentPrompt })}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <Image
                  width={16}
                  height={16}
                  src="/brand-icons/v0.svg"
                  alt=""
                  aria-hidden="true"
                  className="size-4 shrink-0 object-contain dark:invert"
                />
                Open in v0
              </DropdownMenuItem>
              <DropdownMenuItem
                onSelect={async () => {
                  try {
                    await navigator.clipboard.writeText(markdown);
                    setStatus('copied');
                  } catch {
                    setStatus('error');
                  }
                }}
              >
                <Image
                  width={16}
                  height={16}
                  src="/agent-icons/antigravity.png"
                  alt=""
                  aria-hidden="true"
                  className="size-4 shrink-0 object-contain"
                />
                Copy for Antigravity
              </DropdownMenuItem>
              <DropdownMenuItem
                onSelect={async () => {
                  try {
                    await navigator.clipboard.writeText(markdown);
                    setStatus('copied');
                  } catch {
                    setStatus('error');
                  }
                }}
              >
                <Image
                  width={16}
                  height={16}
                  src="/agent-icons/opencode.png"
                  alt=""
                  aria-hidden="true"
                  className="size-4 shrink-0 object-contain"
                />
                Copy for OpenCode
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </InputGroupItem>
      </InputGroup>
      <span role="status" className="sr-only">
        {status === 'copied'
          ? 'Page Markdown copied.'
          : status === 'error'
            ? 'Could not copy. Check clipboard permissions and try again.'
            : ''}
      </span>
    </>
  );
}

export { CopyAgentGuidance };

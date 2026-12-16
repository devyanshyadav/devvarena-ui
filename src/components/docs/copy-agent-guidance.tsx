'use client';

import Image from 'next/image';
import {
  Clipboard,
  ClipboardIcon,
  ClipboardLabel,
  ClipboardTrigger,
} from '@/components/library/clipboard';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/library/dropdown-menu';
import { DvCaretDown } from '@/components/library/dv-icons';
import { InputGroup, InputGroupItem } from '@/components/library/input-group';

function CopyAgentGuidance({ markdown, agentPrompt }: { markdown: string; agentPrompt: string }) {
  return (
    <InputGroup size="sm" aria-label="Page actions">
      <InputGroupItem>
        <Clipboard value={markdown} className="block w-full">
          <ClipboardTrigger variant="outline" size="sm">
            <ClipboardIcon />
            <ClipboardLabel />
          </ClipboardTrigger>
        </Clipboard>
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
                </a>
              }
            />
            <DropdownMenuItem
              render={
                <a
                  href={`https://claude.ai/new?${new URLSearchParams({ q: agentPrompt })}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    width={16}
                    height={16}
                    src="/agent-icons/claude.png"
                    alt=""
                    aria-hidden="true"
                    className="size-4 shrink-0 object-contain"
                  />
                  Open in Claude
                </a>
              }
            />
            <DropdownMenuItem
              render={
                <a
                  href={`https://cursor.com/link/prompt?${new URLSearchParams({ text: agentPrompt })}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    width={16}
                    height={16}
                    src="/agent-icons/cursor.png"
                    alt=""
                    aria-hidden="true"
                    className="size-4 shrink-0 object-contain"
                  />
                  Open in Cursor
                </a>
              }
            />
            <DropdownMenuItem
              render={
                <a
                  href={`https://v0.app?${new URLSearchParams({ q: agentPrompt })}`}
                  target="_blank"
                  rel="noopener noreferrer"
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
                </a>
              }
            />
            <Clipboard value={markdown} className="block w-full">
              <ClipboardTrigger
                render={<DropdownMenuItem />}
                variant="ghost"
                size="sm"
                className="h-8 w-full justify-start px-2.5 text-xs font-normal"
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
              </ClipboardTrigger>
            </Clipboard>
            <Clipboard value={markdown} className="block w-full">
              <ClipboardTrigger
                render={<DropdownMenuItem />}
                variant="ghost"
                size="sm"
                className="h-8 w-full justify-start px-2.5 text-xs font-normal"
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
              </ClipboardTrigger>
            </Clipboard>
          </DropdownMenuContent>
        </DropdownMenu>
      </InputGroupItem>
    </InputGroup>
  );
}

export { CopyAgentGuidance };

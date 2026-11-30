'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import { DvBookmark, DvCheck, DvCopy, DvShare } from '@/components/library/dv-icons';
import { InputGroup, InputGroupItem } from '@/components/library/input-group';
import {
  createTooltipController,
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipTrigger,
} from '@/components/library/tooltip';

type ActionTip = {
  label: string;
  shortcut?: string;
};

export function TooltipDemo() {
  const [controller] = useState(() => createTooltipController<ActionTip>());
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <>
      <InputGroup aria-label="Document actions" className="w-fit">
        <InputGroupItem>
          <TooltipTrigger
            controller={controller}
            payload={{ label: copied ? 'Copied!' : 'Copy link', shortcut: '⌘C' }}
            render={<Button variant="ghost" size="icon-md" />}
            aria-label={copied ? 'Copied link' : 'Copy link'}
            onClick={() => {
              setCopied(true);
              setTimeout(() => setCopied(false), 1600);
            }}
          >
            {copied ? <DvCheck aria-hidden="true" /> : <DvCopy aria-hidden="true" />}
          </TooltipTrigger>
        </InputGroupItem>

        <InputGroupItem>
          <TooltipTrigger
            controller={controller}
            payload={{ label: saved ? 'Bookmarked' : 'Bookmark', shortcut: '⌘D' }}
            render={<Button variant="ghost" size="icon-md" />}
            aria-label={saved ? 'Remove bookmark' : 'Bookmark'}
            aria-pressed={saved}
            onClick={() => setSaved((value) => !value)}
          >
            <DvBookmark aria-hidden="true" className={saved ? 'fill-current' : undefined} />
          </TooltipTrigger>
        </InputGroupItem>

        <InputGroupItem>
          <TooltipTrigger
            controller={controller}
            payload={{ label: 'Share with team' }}
            render={<Button variant="ghost" size="icon-md" />}
            aria-label="Share"
          >
            <DvShare aria-hidden="true" />
          </TooltipTrigger>
        </InputGroupItem>
      </InputGroup>

      <Tooltip controller={controller} delay={200} closeDelay={120} closeOnPress={false}>
        <TooltipContent<ActionTip> variant="bevel" className="gap-2">
          {({ payload }) =>
            payload && (
              <>
                <span>{payload.label}</span>
                {payload.shortcut && (
                  <kbd className="rounded bg-background/15 px-1 py-0.5 font-mono text-[0.6875rem]">
                    {payload.shortcut}
                  </kbd>
                )}
                <TooltipArrow />
              </>
            )
          }
        </TooltipContent>
      </Tooltip>
    </>
  );
}

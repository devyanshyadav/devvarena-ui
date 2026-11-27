'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import { ClockIcon, InfoIcon } from '@/components/library/soft-icons';
import {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipTrigger,
} from '@/components/library/tooltip';

export function TooltipStatesDemo() {
  const [pinned, setPinned] = useState(false);

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" disabled focusableWhenDisabled />}>
          Deploy to production
        </TooltipTrigger>
        <TooltipContent>
          2 checks still running before deploy
          <TooltipArrow />
        </TooltipContent>
      </Tooltip>

      <Tooltip closeOnPress={false}>
        <TooltipTrigger
          render={<Button variant="outline" />}
          aria-pressed={pinned}
          onClick={() => setPinned((value) => !value)}
        >
          {pinned ? 'Pinned' : 'Pin release'}
        </TooltipTrigger>
        <TooltipContent variant="bevel">
          {pinned ? 'Pinned to workspace sidebar' : 'Keep this release at the top'}
          <TooltipArrow />
        </TooltipContent>
      </Tooltip>

      <Tooltip toggleable>
        <TooltipTrigger render={<Button variant="outline" />}>
          <InfoIcon aria-hidden="true" />
          SLA info
        </TooltipTrigger>
        <TooltipContent side="bottom" className="gap-2">
          <ClockIcon aria-hidden="true" />
          <span>99.95% uptime · 15m response</span>
          <TooltipArrow />
        </TooltipContent>
      </Tooltip>
    </div>
  );
}

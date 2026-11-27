'use client';

import { useState } from 'react';
import { Badge } from '@/components/library/badge';
import { Button } from '@/components/library/button';
import { FileTextIcon, InfoIcon } from '@/components/library/soft-icons';
import {
  createTooltipController,
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipTrigger,
} from '@/components/library/tooltip';

const files = [
  'README.md',
  '2026-q4-enterprise-billing-reconciliation-report.csv',
  'architecture-decision-record-014-caching.md',
];

export function TooltipTruncationAnchorDemo() {
  const [statusBadge, setStatusBadge] = useState<HTMLSpanElement | null>(null);
  const [fileController] = useState(() => createTooltipController<string>());

  return (
    <div className="w-full max-w-xs space-y-3 rounded-xl border border-border bg-card p-3 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <span ref={setStatusBadge} className="inline-flex">
          <Badge variant="soft">Production · v2.4</Badge>
        </span>
        <Tooltip delay={150}>
          <TooltipTrigger
            render={<Button variant="ghost" size="icon-xs" />}
            aria-label="Deployment details"
          >
            <InfoIcon aria-hidden="true" />
          </TooltipTrigger>
          <TooltipContent anchor={statusBadge} side="top" size="sm">
            Deployed 4m ago · us-east-1
            <TooltipArrow />
          </TooltipContent>
        </Tooltip>
      </div>

      <div className="space-y-0.5">
        {files.map((file) => (
          <TooltipTrigger
            key={file}
            controller={fileController}
            payload={file}
            render={
              <button
                type="button"
                className="flex w-full min-w-0 items-center gap-2 rounded-md px-2 py-1.5 text-start text-sm text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
              />
            }
          >
            <FileTextIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
            <span data-truncate="" className="min-w-0 flex-1 truncate">
              {file}
            </span>
          </TooltipTrigger>
        ))}
      </div>

      <Tooltip
        controller={fileController}
        delay={150}
        closeDelay={120}
        onOpenChange={(next, details) => {
          if (!next) return;
          const trigger = details.event?.currentTarget as HTMLElement | null;
          const label = trigger?.querySelector<HTMLElement>('[data-truncate]');
          if (label && label.scrollWidth <= label.clientWidth) {
            details.cancel();
          }
        }}
      >
        <TooltipContent<string> side="left" size="sm">
          {({ payload }) => (
            <>
              {payload}
              <TooltipArrow />
            </>
          )}
        </TooltipContent>
      </Tooltip>
    </div>
  );
}

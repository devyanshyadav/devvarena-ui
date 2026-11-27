'use client';

import { Button } from '@/components/library/button';
import { SparkleIcon } from '@/components/library/soft-icons';
import {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipTrigger,
} from '@/components/library/tooltip';

export function TooltipVariantsDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Tooltip delay={150}>
        <TooltipTrigger render={<Button variant="outline" />}>Devvarena UI</TooltipTrigger>
        <TooltipContent variant="bevel">
          Tactile inset highlight surface (default)
          <TooltipArrow />
        </TooltipContent>
      </Tooltip>

      <Tooltip delay={150}>
        <TooltipTrigger render={<Button variant="outline" />}>Flat</TooltipTrigger>
        <TooltipContent variant="flat">
          Clean flat tooltip surface
          <TooltipArrow />
        </TooltipContent>
      </Tooltip>

      <Tooltip delay={150}>
        <TooltipTrigger render={<Button variant="outline" />}>
          <SparkleIcon aria-hidden="true" />
          Fancy
        </TooltipTrigger>
        <TooltipContent variant="fancy">
          Gradient top accent for AI &amp; Pro hints
          <TooltipArrow />
        </TooltipContent>
      </Tooltip>
    </div>
  );
}

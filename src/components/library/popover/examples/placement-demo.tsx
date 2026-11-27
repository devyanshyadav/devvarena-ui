'use client';

import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/library/popover';

function PopoverPlacementDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {(['left', 'top', 'right'] as const).map((side) => (
        <Popover key={side}>
          <PopoverTrigger>{side}</PopoverTrigger>
          <PopoverContent side={side} arrow arrowPadding={12} className="w-60">
            <PopoverHeader>
              <PopoverTitle>A small nudge</PopoverTitle>
              <PopoverDescription>
                Keep useful context close to the thing it explains.
              </PopoverDescription>
            </PopoverHeader>
          </PopoverContent>
        </Popover>
      ))}
    </div>
  );
}

export { PopoverPlacementDemo };

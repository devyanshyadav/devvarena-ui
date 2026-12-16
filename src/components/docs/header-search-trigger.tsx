'use client';

import { useSearchContext } from 'fumadocs-ui/contexts/search';
import { Button } from '@/components/library/button';
import { DvSearch } from '@/components/library/dv-icons';
import { cn } from '@/lib/utils';

type HeaderSearchTriggerProps = {
  compact?: boolean;
  className?: string;
};

function HeaderSearchTrigger({ compact = false, className }: HeaderSearchTriggerProps) {
  const { setOpenSearch, hotKey } = useSearchContext();

  if (compact) {
    return (
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label="Open search"
        onClick={() => setOpenSearch(true)}
        className={className}
      >
        <DvSearch aria-hidden="true" />
      </Button>
    );
  }

  return (
    <Button
      variant="outline"
      size="sm"
      aria-label="Open search"
      onClick={() => setOpenSearch(true)}
      className={cn(
        'min-w-56 h-9 justify-between bg-background/80 px-2.5 font-normal text-muted-foreground hover:text-foreground',
        className,
      )}
    >
      <span className="inline-flex items-center gap-2">
        <DvSearch aria-hidden="true" className="size-3.5 shrink-0" />
        <span>Search</span>
      </span>
      <span className="inline-flex items-center gap-0.5">
        {hotKey.map((item, index) => (
          <kbd
            // biome-ignore lint/suspicious/noArrayIndexKey: Static hotkey sequence from search context.
            key={index}
            className="inline-flex h-5 min-w-5 items-center justify-center rounded-sm border border-border bg-muted px-1 font-sans text-[0.6875rem] font-medium text-muted-foreground"
          >
            {item.display}
          </kbd>
        ))}
      </span>
    </Button>
  );
}

function HeaderSearchTriggerCompact({ className }: { className?: string }) {
  return <HeaderSearchTrigger compact className={className} />;
}

export { HeaderSearchTrigger, HeaderSearchTriggerCompact, type HeaderSearchTriggerProps };

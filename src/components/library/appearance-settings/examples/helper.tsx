'use client';

import type { ComponentProps } from 'react';
import { Radio } from '@/components/library/radio';
import { CheckIcon } from '@/components/library/soft-icons';
import { cn } from '@/lib/utils';

type ThemeMode = 'system' | 'light' | 'dark';

export type ThemePreviewOptionProps = Omit<
  ComponentProps<typeof Radio>,
  'children' | 'render' | 'className'
> & {
  preview: ThemeMode;
  label: string;
  className?: string;
};

function ThemePane({ mode }: { mode: Exclude<ThemeMode, 'system'> }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex min-w-0 flex-1 flex-col overflow-hidden bg-card text-card-foreground',
        mode,
      )}
    >
      <span className="flex h-1/5 min-h-2 shrink-0 items-center gap-0.5 border-b border-border bg-muted px-2">
        <span className="size-0.5 rounded-full bg-muted-foreground/60" />
        <span className="size-0.5 rounded-full bg-muted-foreground/45" />
        <span className="size-0.5 rounded-full bg-muted-foreground/30" />
      </span>
      <span className="flex min-h-0 flex-1">
        <span className="w-1/5 shrink-0 border-e border-border bg-muted/60" />
        <span className="flex flex-1 flex-col justify-center gap-1.5 p-2">
          <span className="h-1 w-3/4 rounded-full bg-foreground/65" />
          <span className="h-0.5 w-full rounded-full bg-muted-foreground/35" />
          <span className="h-0.5 w-4/5 rounded-full bg-muted-foreground/25" />
        </span>
      </span>
    </span>
  );
}

/** Theme radio card with a miniature preview using the library's theme tokens. */
export function ThemePreviewOption({
  preview,
  label,
  className,
  ...props
}: ThemePreviewOptionProps) {
  return (
    <Radio
      {...props}
      variant="plain"
      className={cn(
        'group relative flex min-w-0 cursor-pointer flex-col gap-2 text-center text-sm data-disabled:cursor-not-allowed data-disabled:opacity-50',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="relative flex aspect-[1.35] w-full items-center justify-center overflow-hidden rounded-md border border-border bg-muted p-3 transition-[border-color,box-shadow] group-data-checked:border-primary/60 group-data-checked:ring-2 group-data-checked:ring-primary/15 motion-reduce:transition-none"
      >
        <span className="flex h-full w-full overflow-hidden rounded-md border border-border shadow-sm [&>span+span]:border-s [&>span+span]:border-border">
          {preview === 'system' ? (
            <>
              <ThemePane mode="light" />
              <ThemePane mode="dark" />
            </>
          ) : (
            <ThemePane mode={preview} />
          )}
        </span>
      </span>
      <span className="font-medium group-data-checked:text-primary">{label}</span>
      <CheckIcon
        aria-hidden="true"
        className="pointer-events-none absolute end-1.5 top-1.5 size-4 rounded-full bg-primary p-0.5 text-primary-foreground opacity-0 group-data-checked:opacity-100"
      />
    </Radio>
  );
}

export type AccentColorOptionProps = Omit<
  ComponentProps<typeof Radio>,
  'children' | 'render' | 'color' | 'className'
> & {
  color: string;
  label: string;
  className?: string;
};

export function AccentColorOption({ color, label, className, ...props }: AccentColorOptionProps) {
  return (
    <Radio
      {...props}
      aria-label={props['aria-label'] ?? label}
      variant="plain"
      className={cn(
        'group relative flex size-10 cursor-pointer items-center justify-center data-disabled:cursor-not-allowed data-disabled:opacity-50',
        className,
      )}
    >
      <span
        aria-hidden="true"
        style={{ backgroundColor: color }}
        className="size-6 rounded-full border border-foreground/10 shadow-sm ring-offset-2 ring-offset-card transition-shadow group-data-checked:ring-2 group-data-checked:ring-ring motion-reduce:transition-none"
      />
    </Radio>
  );
}

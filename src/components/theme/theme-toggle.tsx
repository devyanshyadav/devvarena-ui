'use client';

import { useTheme } from 'fumadocs-ui/provider/base';
import { useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';
import { Button } from '@/components/library/button';
import { DvMoon, DvSun } from '@/components/library/dv-icons';
import { cn } from '@/lib/utils';

const subscribeNoop = () => () => {};

function runThemeWipe(doc: Document | null | undefined, update: () => void) {
  if (
    !doc ||
    typeof doc.startViewTransition !== 'function' ||
    matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    update();
    return;
  }
  const root = doc.documentElement;
  root.dataset.themeTransition = '';
  const transition = doc.startViewTransition(() => flushSync(update));
  void transition.finished.finally(() => {
    delete root.dataset.themeTransition;
  });
}

function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );

  const isDark = mounted && resolvedTheme === 'dark';

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label="Dark mode"
      aria-pressed={isDark}
      title="Toggle light/dark mode"
      className={className}
      onClick={() => runThemeWipe(document, () => setTheme(isDark ? 'light' : 'dark'))}
    >
      <span aria-hidden="true" className="relative flex size-4 items-center justify-center">
        <DvMoon
          className={cn(
            'absolute inset-0 size-4',
            isDark
              ? 'hidden'
              : 'motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-75 motion-safe:spin-in-[-90deg] duration-200',
          )}
        />
        <DvSun
          className={cn(
            'absolute inset-0 size-4',
            isDark
              ? 'motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-75 motion-safe:spin-in-90 duration-200'
              : 'hidden',
          )}
        />
      </span>
    </Button>
  );
}

export { runThemeWipe, ThemeToggle };

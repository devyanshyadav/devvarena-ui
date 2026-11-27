'use client';

import { useSidebar } from 'fumadocs-ui/components/sidebar/base';
import { useTheme } from 'fumadocs-ui/provider/base';
import {
  type ComponentProps,
  type RefObject,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from 'react';
import { flushSync } from 'react-dom';
import { Button } from '@/components/library/button';
import { MoonIcon, SunIcon } from '@/components/library/soft-icons';
import { SiteThemeContext, SiteThemePicker } from '@/components/theme/site-theme';
import { type SiteTheme, siteThemeVars } from '@/lib/theme/site-themes';
import { cn } from '@/lib/utils';

/** Custom controls composed through the public Fumadocs actions slot. */
export function DocsHeaderActions({ className, ...props }: ComponentProps<'div'>) {
  const { collapsed } = useSidebar();

  return (
    <div
      {...props}
      data-collapsed={collapsed || undefined}
      className={cn(
        'docs-header-actions relative flex min-w-0 max-w-full shrink-0 items-center justify-between gap-2 transition-[border-radius,background-color,border-color,box-shadow,padding,margin] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
        collapsed
          ? 'self-center rounded-xl border border-fd-border bg-fd-card/90 p-1 shadow-sm backdrop-blur-sm'
          : 'self-start -me-[17px] -mt-px rounded-es-2xl border-b border-s border-fd-border bg-fd-card px-2.5 py-2',
        className,
      )}
    >
      {/* Curved top-right corner fillets that blend the notch into the outer bg-fd-card surface */}
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className={cn(
          'pointer-events-none absolute top-0 -start-4 size-4 overflow-visible text-fd-card transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] max-md:hidden motion-reduce:transition-none rtl:-scale-x-100',
          collapsed ? 'opacity-0' : 'opacity-100',
        )}
      >
        <path d="M0 0H16V16C16 7.16344 8.83656 0 0 0Z" fill="currentColor" />
        <path
          d="M0 0.5C8.56 0.5 15.5 7.44 15.5 16"
          fill="none"
          className="stroke-fd-border"
          strokeWidth="1"
        />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className={cn(
          'pointer-events-none absolute -bottom-4 end-0 size-4 overflow-visible text-fd-card transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] max-md:hidden motion-reduce:transition-none rtl:-scale-x-100',
          collapsed ? 'opacity-0' : 'opacity-100',
        )}
      >
        <path d="M0 0H16V16C16 7.16344 8.83656 0 0 0Z" fill="currentColor" />
        <path
          d="M0 0.5C8.56 0.5 15.5 7.44 15.5 16"
          fill="none"
          className="stroke-fd-border"
          strokeWidth="1"
        />
      </svg>
      <DocsThemeControls />
    </div>
  );
}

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

export function DocsThemeControls({ stageRef }: { stageRef?: RefObject<HTMLElement | null> } = {}) {
  const { resolvedTheme, setTheme } = useTheme();
  const parentTheme = useContext(SiteThemeContext);
  const [darkOverride, setDarkOverride] = useState<boolean | null>(null);
  const [themeOverride, setThemeOverride] = useState<SiteTheme | null | undefined>(undefined);

  // biome-ignore lint/correctness/useExhaustiveDependencies: A site theme change clears the preview override.
  useEffect(() => {
    if (stageRef) setDarkOverride(null);
  }, [stageRef, resolvedTheme]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: A saved site theme change clears the preview override.
  useEffect(() => {
    if (stageRef) setThemeOverride(undefined);
  }, [stageRef, parentTheme?.saved]);

  const isDark = (stageRef ? darkOverride : null) ?? resolvedTheme === 'dark';
  const hasLocalOverride = Boolean(stageRef && themeOverride !== undefined);
  const saved = hasLocalOverride ? (themeOverride ?? null) : (parentTheme?.saved ?? null);

  useLayoutEffect(() => {
    const stage = stageRef?.current;
    if (!stage) return;
    stage.classList.toggle('dark', isDark);
    stage.classList.toggle('light', !isDark);
    stage.style.colorScheme = isDark ? 'dark' : 'light';
    stage.toggleAttribute('data-local-theme', hasLocalOverride);
    for (const prop of Array.from(stage.style)) {
      if (prop.startsWith('--')) stage.style.removeProperty(prop);
    }
    for (const [prop, value] of Object.entries(siteThemeVars(saved, isDark))) {
      stage.style.setProperty(prop, value);
    }
  }, [stageRef, isDark, saved, hasLocalOverride]);

  const themeContextValue = useMemo(
    () => ({
      saved,
      ready: stageRef ? true : (parentTheme?.ready ?? false),
      apply: stageRef
        ? (next: SiteTheme | null) => {
            setThemeOverride(next);
            return true;
          }
        : (parentTheme?.apply ?? (() => false)),
    }),
    [saved, stageRef, parentTheme?.ready, parentTheme?.apply],
  );

  return (
    <SiteThemeContext value={themeContextValue}>
      <div className="flex items-center gap-1">
        <SiteThemePicker />
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Dark mode"
          aria-pressed={isDark}
          title="Toggle light/dark mode"
          onClick={() => {
            if (stageRef) {
              setDarkOverride(!isDark);
            } else {
              runThemeWipe(document, () => setTheme(isDark ? 'light' : 'dark'));
            }
          }}
        >
          <span aria-hidden="true" className="relative">
            <MoonIcon
              className={cn(
                'absolute inset-0',
                isDark
                  ? 'hidden'
                  : 'motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-75 motion-safe:spin-in-[-90deg] duration-200',
              )}
            />
            <SunIcon
              className={cn(
                'absolute inset-0',
                isDark
                  ? 'motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-75 motion-safe:spin-in-90 duration-200'
                  : 'hidden',
              )}
            />
          </span>
        </Button>
      </div>
    </SiteThemeContext>
  );
}

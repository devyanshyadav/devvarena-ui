'use client';

import type { AgentStep } from '@ui-sdk/react/agent';
import { useTheme } from 'fumadocs-ui/provider/base';
import {
  type CSSProperties,
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Button } from '@/components/library/button';
import { DvCaretLeft, DvCaretRight } from '@/components/library/dv-icons';
import { InputGroup, InputGroupItem } from '@/components/library/input-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectTrigger,
  SelectValue,
} from '@/components/library/select';
import { getPreviewAgent } from '@/lib/preview/preview-agent';
import { parseSiteTheme, type SiteTheme, siteThemeVars } from '@/lib/theme/site-themes';
import { cn } from '@/lib/utils';
import { type AgentSignal, type ExecutedAgentStep, HomeAgentActivity } from './home-agent-activity';
import {
  HomeAgentSignalLine,
  SIGNAL_DURATION_MS,
  SIGNAL_IMPACT_MS,
} from './home-agent-signal-line';

const defaultItem = { value: 'default', label: 'Project default' };
const swatchTokens = ['primary', 'secondary', 'accent'] as const;
const defaultSwatches = ['#71717a', '#d4d4d8', '#a1a1aa'] as const;
const autoCycleLimit = 3;
const autoCycleInterval = 2200;
const autoCycleInitialDelay = 900;
const autoCycleOpenHold = 700;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function ThemeSwatches({ theme, isDark }: { theme: SiteTheme | null; isDark: boolean }) {
  const palette = theme ? (isDark ? theme.dark : theme.light) : null;
  return (
    <span aria-hidden="true" className="flex shrink-0 -space-x-1">
      {swatchTokens.map((token, index) => (
        <span
          key={token}
          style={{ backgroundColor: palette?.[token] ?? defaultSwatches[index] }}
          className="size-3.5 rounded-full border border-popover shadow-[0_0_0_1px_rgb(0_0_0/0.06)]"
        />
      ))}
    </span>
  );
}

function HomeThemePreview({ children }: { children: ReactNode }) {
  const { resolvedTheme } = useTheme();
  const [showPreview, setShowPreview] = useState(false);
  const [themes, setThemes] = useState<SiteTheme[]>([]);
  const [selection, setSelection] = useState(defaultItem.value);
  const [error, setError] = useState(false);
  const [agentPaused, setAgentPaused] = useState(false);
  const [pendingIntent, setPendingIntent] = useState<string | null>(null);
  const [lastAgentStep, setLastAgentStep] = useState<ExecutedAgentStep | null>(null);
  const [signals, setSignals] = useState<AgentSignal[]>([]);
  const controlsRef = useRef<HTMLDivElement>(null);
  const autoAppliedRef = useRef(false);
  const pausedRef = useRef(false);
  const mountedRef = useRef(true);
  const stepSeqRef = useRef(0);
  const signalSeqRef = useRef(0);
  const lastUserSignalRef = useRef(0);
  const lastUserActionRef = useRef(0);
  const themeByNameRef = useRef<Map<string, SiteTheme>>(new Map());

  const handlePausedChange = useCallback((paused: boolean) => {
    pausedRef.current = paused;
    setAgentPaused(paused);
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    const media = window.matchMedia('(min-width: 768px)');
    const sync = () => setShowPreview(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => {
      mountedRef.current = false;
      media.removeEventListener('change', sync);
    };
  }, []);

  const markUserInteraction = () => {
    lastUserActionRef.current = Date.now();
  };

  const removeSignal = useCallback((id: number) => {
    setSignals((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const emitSignal = useCallback((direction: AgentSignal['direction']) => {
    if (direction === 'to-agent') {
      const now = Date.now();
      if (now - lastUserSignalRef.current < 160) return;
      lastUserSignalRef.current = now;
    }
    signalSeqRef.current += 1;
    const id = Date.now() * 100 + (signalSeqRef.current % 100);
    setSignals((prev) => [...prev.slice(-3), { id, direction }]);
    // Fallback cleanup for mobile (<sm) or reduced-motion where onAnimationEnd does not fire.
    window.setTimeout(() => {
      if (mountedRef.current) {
        setSignals((prev) => prev.filter((item) => item.id !== id));
      }
    }, SIGNAL_DURATION_MS + 250);
  }, []);

  const emitUserSignal = useCallback(() => {
    emitSignal('to-agent');
  }, [emitSignal]);

  const runAgentSteps = useCallback(
    async (steps: AgentStep[], shouldAbort?: () => boolean) => {
      const primaryStep = steps.find((step) => step.action === 'setValue') ?? steps.at(-1);
      const intentLabel = (() => {
        if (!primaryStep) return null;
        if (primaryStep.action === 'setValue' && typeof primaryStep.args?.[0] === 'string') {
          const name = primaryStep.args[0];
          const title =
            name === defaultItem.value
              ? defaultItem.label
              : (themeByNameRef.current.get(name)?.title ?? name);
          return `Picking ${title}…`;
        }
        if (primaryStep.action === 'setOpen') {
          return primaryStep.args?.[0] ? 'Opening theme menu…' : 'Closing theme menu…';
        }
        if (primaryStep.action === 'press') {
          return primaryStep.ref === 'Previous theme' ? 'Previous theme…' : 'Next theme…';
        }
        return 'Updating controls…';
      })();

      if (intentLabel) setPendingIntent(intentLabel);
      emitSignal('to-control');

      const travelMs =
        prefersReducedMotion() || (typeof window !== 'undefined' && window.innerWidth < 640)
          ? 0
          : SIGNAL_IMPACT_MS;
      if (travelMs > 0) {
        await new Promise<void>((resolve) => {
          window.setTimeout(resolve, travelMs);
        });
      }

      if (!mountedRef.current || shouldAbort?.()) {
        if (mountedRef.current) setPendingIntent(null);
        return false;
      }

      const result = await getPreviewAgent().act({ steps });
      if (!mountedRef.current) return false;

      setPendingIntent(null);
      const recorded = steps.at(-1);
      if (recorded) {
        stepSeqRef.current += 1;
        setLastAgentStep({
          id: Date.now() * 100 + (stepSeqRef.current % 100),
          step: recorded,
          ok: result.ok,
        });
      }
      return result.ok;
    },
    [emitSignal],
  );

  useEffect(() => {
    if (!showPreview) return;
    const controller = new AbortController();
    fetch('/api/themes', { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error('Theme catalog unavailable');
        const data: { themes?: unknown } = await response.json();
        const presets = Array.isArray(data.themes)
          ? data.themes.map(parseSiteTheme).filter((theme) => theme !== null)
          : [];
        if (!presets.length) throw new Error('Empty theme catalog');
        themeByNameRef.current = new Map(presets.map((item) => [item.name, item]));
        if (!controller.signal.aborted) setThemes(presets);
      })
      .catch(() => {
        if (!controller.signal.aborted) setError(true);
      });
    return () => controller.abort();
  }, [showPreview]);

  useEffect(() => {
    if (!showPreview || !themes.length || autoAppliedRef.current) return;
    autoAppliedRef.current = true;

    let cancelled = false;
    let cycleTimer = 0;
    let selectTimer = 0;
    let dropdownCount = 0;
    let direction: 'next' | 'previous' = 'next';
    const pool = [...themes];
    const agent = getPreviewAgent();

    const isSelectOpen = () =>
      Boolean(
        agent
          .snapshot()
          .find((item) => item.component === 'select' && item.label === 'Preview theme')?.open,
      );

    const isUserBusy = () =>
      pausedRef.current ||
      document.hidden ||
      isSelectOpen() ||
      Boolean(controlsRef.current?.matches(':hover, :active'));

    const scheduleNext = (delay = autoCycleInterval) => {
      if (cancelled) return;
      window.clearTimeout(cycleTimer);
      cycleTimer = window.setTimeout(runStep, delay);
    };

    const runStep = async () => {
      if (cancelled) return;
      if (isUserBusy()) {
        scheduleNext(autoCycleInterval);
        return;
      }
      const remainingCooldown = autoCycleInterval - (Date.now() - lastUserActionRef.current);
      if (remainingCooldown > 0) {
        scheduleNext(remainingCooldown);
        return;
      }

      if (dropdownCount < autoCycleLimit && pool.length) {
        const pickIndex = Math.floor(Math.random() * pool.length);
        const [picked] = pool.splice(pickIndex, 1);
        if (!picked) return;
        dropdownCount += 1;

        const openStartedAt = Date.now();
        const opened = await runAgentSteps(
          [{ ref: 'Preview theme', action: 'setOpen', args: [true] }],
          () => cancelled || pausedRef.current || lastUserActionRef.current > openStartedAt,
        );
        if (!opened || cancelled) {
          scheduleNext(autoCycleInterval);
          return;
        }
        selectTimer = window.setTimeout(async () => {
          const selectStartedAt = Date.now();
          if (
            cancelled ||
            pausedRef.current ||
            Date.now() - lastUserActionRef.current < autoCycleOpenHold
          ) {
            scheduleNext(autoCycleInterval);
            return;
          }
          const applied = await runAgentSteps(
            [
              { ref: 'Preview theme', action: 'setValue', args: [picked.name] },
              { ref: 'Preview theme', action: 'setOpen', args: [false] },
            ],
            () => cancelled || pausedRef.current || lastUserActionRef.current > selectStartedAt,
          );
          if (
            applied &&
            document.activeElement instanceof HTMLElement &&
            controlsRef.current?.contains(document.activeElement)
          ) {
            document.activeElement.blur();
          }
          scheduleNext(autoCycleInterval);
        }, autoCycleOpenHold);
        return;
      }

      const pressStartedAt = Date.now();
      const ref = direction === 'next' ? 'Next theme' : 'Previous theme';
      const ok = await runAgentSteps(
        [{ ref, action: 'press' }],
        () => cancelled || pausedRef.current || lastUserActionRef.current > pressStartedAt,
      );
      if (!ok && !cancelled && !pausedRef.current && lastUserActionRef.current <= pressStartedAt) {
        direction = direction === 'next' ? 'previous' : 'next';
        const reverseRef = direction === 'next' ? 'Next theme' : 'Previous theme';
        const reverseStartedAt = Date.now();
        await runAgentSteps(
          [{ ref: reverseRef, action: 'press' }],
          () => cancelled || pausedRef.current || lastUserActionRef.current > reverseStartedAt,
        );
      }
      scheduleNext(autoCycleInterval);
    };

    scheduleNext(autoCycleInitialDelay);

    return () => {
      cancelled = true;
      autoAppliedRef.current = false;
      window.clearTimeout(cycleTimer);
      window.clearTimeout(selectTimer);
    };
  }, [showPreview, themes, runAgentSteps]);

  const items = useMemo(
    () => [defaultItem, ...themes.map(({ name, title }) => ({ value: name, label: title }))],
    [themes],
  );
  const index = items.findIndex(({ value }) => value === selection);
  const previous = items[index - 1];
  const next = items[index + 1];
  const isDark = resolvedTheme === 'dark';
  const themeByName = useMemo(() => new Map(themes.map((item) => [item.name, item])), [themes]);
  const theme = themeByName.get(selection) ?? null;
  const resolveThemeTitle = useCallback(
    (name: string) =>
      name === defaultItem.value ? defaultItem.label : (themeByName.get(name)?.title ?? name),
    [themeByName],
  );
  const themeTitle = resolveThemeTitle(selection);
  const previewStyle = useMemo(
    () => siteThemeVars(theme, isDark) as CSSProperties,
    [theme, isDark],
  );

  if (!showPreview) return null;

  return (
    <div className="min-w-0 [--showcase-edge:var(--background)]">
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 sm:min-h-16 sm:flex-nowrap sm:items-stretch sm:gap-2">
        <div className="sm:self-start">
          <HomeAgentActivity
            controlsRef={controlsRef}
            selection={selection}
            themeTitle={themeTitle}
            resolveThemeTitle={resolveThemeTitle}
            pendingIntent={pendingIntent}
            lastStep={lastAgentStep}
            paused={agentPaused}
            onPausedChange={handlePausedChange}
            onRunSteps={runAgentSteps}
            onUserSignal={emitUserSignal}
            getRandomTheme={() => {
              const candidates = themes.filter((item) => item.name !== selection);
              return candidates[Math.floor(Math.random() * candidates.length)]?.name;
            }}
          />
        </div>
        <HomeAgentSignalLine signals={signals} onSignalComplete={removeSignal} />
        <div
          ref={controlsRef}
          className="ms-auto flex shrink-0 flex-col items-end gap-2 sm:ms-0 sm:self-end"
        >
          <InputGroup size="sm" aria-label="tweakcn themes" className="w-fit max-w-full">
            <InputGroupItem>
              <Button
                variant="outline"
                size="icon-sm"
                aria-label="Previous theme"
                disabled={!previous}
                onClick={(_event, details) => {
                  if (details.source !== 'agent') markUserInteraction();
                  if (previous) setSelection(previous.value);
                }}
              >
                <DvCaretLeft aria-hidden="true" className="rtl:rotate-180" />
              </Button>
            </InputGroupItem>
            <InputGroupItem>
              <Select
                items={items}
                popupStyle="joined"
                size="sm"
                value={selection}
                onOpenChange={(_open, details) => {
                  if (details.source !== 'agent') markUserInteraction();
                }}
                onValueChange={(value, details) => {
                  if (details.source !== 'agent') markUserInteraction();
                  if (value) setSelection(value);
                }}
              >
                <SelectTrigger
                  aria-label="Preview theme"
                  disabled={!themes.length}
                  className="w-52"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <ThemeSwatches theme={theme} isDark={isDark} />
                    <SelectValue />
                  </span>
                </SelectTrigger>
                <SelectContent
                  alignItemWithTrigger={false}
                  align="center"
                  mobileTitle="Preview theme"
                >
                  {items.map(({ value, label }) => (
                    <SelectItem key={value} value={value}>
                      <ThemeSwatches theme={themeByName.get(value) ?? null} isDark={isDark} />
                      <SelectItemText>{label}</SelectItemText>
                      <SelectItemIndicator />
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </InputGroupItem>
            <InputGroupItem>
              <Button
                variant="outline"
                size="icon-sm"
                aria-label="Next theme"
                disabled={!next}
                onClick={(_event, details) => {
                  if (details.source !== 'agent') markUserInteraction();
                  if (next) setSelection(next.value);
                }}
              >
                <DvCaretRight aria-hidden="true" className="rtl:rotate-180" />
              </Button>
            </InputGroupItem>
          </InputGroup>
          {error && (
            <p role="status" className="text-xs text-muted-foreground">
              Themes unavailable
            </p>
          )}
        </div>
      </div>
      <div
        data-home-theme-preview=""
        data-local-theme={theme ? '' : undefined}
        style={previewStyle}
        className={cn('text-foreground', theme && (resolvedTheme === 'dark' ? 'dark' : 'light'))}
      >
        {children}
      </div>
    </div>
  );
}

export { HomeThemePreview };

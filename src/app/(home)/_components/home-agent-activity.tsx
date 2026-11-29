'use client';

import type { AgentComponent, AgentStep, ObservedChange } from '@ui-sdk/react/agent';
import { elementOf } from '@ui-sdk/react/observe';
import { type RefObject, useCallback, useEffect, useState } from 'react';
import { Badge } from '@/components/library/badge';
import { Button } from '@/components/library/button';
import { DvAgent, DvPlay } from '@/components/library/dv-icons';
import { Label } from '@/components/library/label';
import {
  Popover,
  PopoverBody,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/library/popover';
import { Separator } from '@/components/library/separator';
import { Switch } from '@/components/library/switch';
import { ValueTransition } from '@/hooks/use-value-transition';
import { getPreviewAgent } from '@/lib/preview/preview-agent';
import { cn } from '@/lib/utils';

export type ExecutedAgentStep = {
  id: number;
  step: AgentStep;
  ok: boolean;
};

export type AgentSignal = {
  id: number;
  direction: 'to-control' | 'to-agent';
};

type TelemetryEvent = {
  id: number;
  label: string;
  summary: string;
  humanAction: string;
  source: string;
  reason?: string;
};

function formatArg(value: unknown): string {
  if (typeof value === 'string') return `"${value}"`;
  if (value === undefined) return '';
  return JSON.stringify(value);
}

function formatStepHuman(
  step: AgentStep,
  themeTitle: string,
  resolveThemeTitle: (name: string) => string,
): string {
  if (step.action === 'setOpen') {
    return step.args?.[0] ? 'Opened theme menu' : `Applied ${themeTitle}`;
  }
  if (step.action === 'setValue') {
    const picked =
      typeof step.args?.[0] === 'string' ? resolveThemeTitle(step.args[0]) : themeTitle;
    return `Picked ${picked}`;
  }
  if (step.action === 'press') {
    return `Switched to ${themeTitle}`;
  }
  return `Updated ${String(step.ref)}`;
}

function formatChangeHuman(
  change: ObservedChange,
  resolveThemeTitle: (name: string) => string,
): string {
  if (change.key === 'open') {
    return change.value ? 'Opened theme menu' : 'Closed theme menu';
  }
  if (change.key === 'value' && typeof change.value === 'string') {
    const title = resolveThemeTitle(change.value);
    return change.source === 'agent' ? `Picked ${title}` : `Selected ${title}`;
  }
  return `Updated ${change.label ?? change.component}`;
}

export function HomeAgentActivity({
  controlsRef,
  selection,
  themeTitle,
  resolveThemeTitle,
  pendingIntent,
  lastStep,
  paused,
  onPausedChange,
  onRunSteps,
  onUserSignal,
  getRandomTheme,
}: {
  controlsRef: RefObject<HTMLElement | null>;
  selection: string;
  themeTitle: string;
  resolveThemeTitle: (name: string) => string;
  pendingIntent?: string | null;
  lastStep: ExecutedAgentStep | null;
  paused: boolean;
  onPausedChange: (paused: boolean) => void;
  onRunSteps: (steps: AgentStep[]) => Promise<boolean>;
  onUserSignal?: () => void;
  getRandomTheme: () => string | undefined;
}) {
  const [controls, setControls] = useState<AgentComponent[]>([]);
  const [events, setEvents] = useState<TelemetryEvent[]>([]);

  const readControls = useCallback(() => {
    const root = controlsRef.current;
    if (!root) return;
    const next = getPreviewAgent()
      .snapshot()
      .filter((item) => {
        if (item.offPage) return false;
        const el = elementOf(item.ref);
        return Boolean(el && root.contains(el));
      });
    setControls(next);
  }, [controlsRef]);

  useEffect(() => {
    if (selection) readControls();
  }, [readControls, selection]);

  useEffect(() => {
    const agent = getPreviewAgent();
    let seq = 0;
    const unsubscribe = agent.subscribe((change: ObservedChange) => {
      const root = controlsRef.current;
      const el = elementOf(change.ref);
      if (!root || !el || !root.contains(el)) return;

      seq += 1;
      const nextEntry: TelemetryEvent = {
        id: Date.now() * 100 + (seq % 100),
        label: change.label ?? change.component,
        summary: `${change.key}: ${formatArg(change.previous)} → ${formatArg(change.value)}`,
        humanAction: formatChangeHuman(change, resolveThemeTitle),
        source: change.source,
        reason: change.reason,
      };
      setEvents((prev) => [nextEntry, ...prev].slice(0, 5));
      if (change.source !== 'agent') onUserSignal?.();
      readControls();
    });
    return unsubscribe;
  }, [controlsRef, onUserSignal, readControls, resolveThemeTitle]);

  useEffect(() => {
    if (!lastStep) return;
    readControls();
    const { step } = lastStep;
    // Button presses are stateless actions, so surface the executed step directly alongside ObservedChange events.
    if (step.action === 'press') {
      setEvents((prev) =>
        [
          {
            id: lastStep.id,
            label: String(step.ref),
            summary: `press("${String(step.ref)}")`,
            humanAction: `Switched to ${themeTitle}`,
            source: 'agent',
            reason: 'act',
          },
          ...prev,
        ].slice(0, 5),
      );
    }
  }, [lastStep, readControls, themeTitle]);

  const selectControl = controls.find((item) => item.component === 'select');
  const latestEvent = events[0];
  const stepIsNewer = Boolean(lastStep && (!latestEvent || lastStep.id >= latestEvent.id));
  const activeSource = pendingIntent
    ? 'agent'
    : stepIsNewer
      ? 'agent'
      : (latestEvent?.source ?? 'agent');
  const actorLabel = activeSource === 'agent' ? 'AI Agent' : 'You';
  const actionLabel = pendingIntent
    ? pendingIntent
    : paused
      ? 'Paused'
      : stepIsNewer && lastStep
        ? formatStepHuman(lastStep.step, themeTitle, resolveThemeTitle)
        : latestEvent
          ? latestEvent.humanAction
          : 'Controlling theme picker';

  return (
    <Popover size="sm" onOpenChange={(open) => open && readControls()}>
      <PopoverTrigger
        variant="outline"
        size="sm"
        aria-label="Inspect live AI agent activity"
        className="h-auto max-w-full min-w-0 gap-2.5 rounded-2xl py-1.5 ps-1.5 pe-3.5 text-start"
      >
        <span className="relative flex size-8 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
          <DvAgent aria-hidden="true" className="size-4.5" />
          <span className="absolute -end-0.5 -bottom-0.5 flex size-2.5 items-center justify-center rounded-2xl bg-background">
            <span
              className={cn(
                'absolute inline-flex size-2 rounded-2xl bg-primary opacity-75',
                !paused && 'motion-safe:animate-ping',
              )}
            />
            <span className="relative inline-flex size-1.5 rounded-2xl bg-primary" />
          </span>
        </span>
        <span className="flex min-w-0 flex-col items-start leading-tight">
          <span className="text-xs font-semibold text-foreground">{actorLabel}</span>
          <ValueTransition
            value={actionLabel}
            className="max-w-44 truncate text-[0.6875rem] font-medium text-muted-foreground sm:max-w-56"
          />
        </span>
      </PopoverTrigger>

      <PopoverContent align="start" side="bottom" className="w-[min(24rem,calc(100vw-2rem))]">
        <PopoverHeader separator className="flex-row items-center justify-between gap-3">
          <PopoverTitle className="flex items-center gap-1.5 text-xs font-semibold">
            <DvAgent aria-hidden="true" className="size-3.5 text-primary" />
            Live UI SDK Agent Bridge
          </PopoverTitle>
          <div className="flex items-center gap-2">
            <Label htmlFor="hero-agent-autoplay" className="text-xs text-muted-foreground">
              Auto-run
            </Label>
            <Switch
              id="hero-agent-autoplay"
              size="xs"
              checked={!paused}
              onCheckedChange={(checked) => onPausedChange(!checked)}
            />
          </div>
        </PopoverHeader>

        <PopoverBody className="grid gap-3">
          <div className="grid gap-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-muted-foreground">agent.snapshot()</span>
              {selectControl && (
                <span className="font-mono text-[0.6875rem] text-muted-foreground">
                  ref: {selectControl.ref}
                </span>
              )}
            </div>
            <pre className="m-0 overflow-x-auto rounded-md border border-border bg-muted/40 p-2.5 font-mono text-[0.6875rem] leading-relaxed text-foreground [scrollbar-width:thin]">
              {selectControl
                ? JSON.stringify(
                    {
                      ref: selectControl.ref,
                      component: selectControl.component,
                      label: selectControl.label,
                      value: selectControl.value,
                      open: selectControl.open,
                      actions: selectControl.actions,
                    },
                    null,
                    2,
                  )
                : '// Waiting for controls…'}
            </pre>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <Button
              size="xs"
              variant="secondary"
              onClick={() =>
                void onRunSteps([
                  {
                    ref: 'Preview theme',
                    action: 'setOpen',
                    args: [!selectControl?.open],
                  },
                ])
              }
            >
              <DvPlay aria-hidden="true" className="size-3" />
              {selectControl?.open ? 'setOpen(false)' : 'setOpen(true)'}
            </Button>
            <Button
              size="xs"
              variant="secondary"
              onClick={() => {
                const random = getRandomTheme();
                if (!random) return;
                void onRunSteps([
                  { ref: 'Preview theme', action: 'setValue', args: [random] },
                  { ref: 'Preview theme', action: 'setOpen', args: [false] },
                ]);
              }}
            >
              <DvPlay aria-hidden="true" className="size-3" />
              setValue(random)
            </Button>
            <Button
              size="xs"
              variant="secondary"
              onClick={() => void onRunSteps([{ ref: 'Next theme', action: 'press' }])}
            >
              <DvPlay aria-hidden="true" className="size-3" />
              press(&quot;Next&quot;)
            </Button>
          </div>

          <Separator />

          <div className="grid gap-1.5">
            <span className="text-xs font-medium text-muted-foreground">
              agent.subscribe() live stream
            </span>
            {events.length === 0 ? (
              <p className="m-0 text-xs text-muted-foreground">Listening for state changes…</p>
            ) : (
              <div className="grid gap-1">
                {events.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between gap-2 rounded-md bg-muted/35 px-2 py-1 font-mono text-[0.6875rem]"
                  >
                    <span className="min-w-0 truncate text-foreground">{entry.summary}</span>
                    <Badge
                      variant="soft"
                      size="xs"
                      status={entry.source === 'agent' ? 'info' : 'neutral'}
                      className="shrink-0"
                    >
                      {entry.source}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </div>
        </PopoverBody>
      </PopoverContent>
    </Popover>
  );
}

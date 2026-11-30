'use client';

import { bindPersistentLayer, supportsTopLayer } from '@ui-sdk/core';
import type { AgentComponent, AgentStep } from '@ui-sdk/react/agent';
import { describeEntry } from '@ui-sdk/react/history';
import { elementOf, observe } from '@ui-sdk/react/observe';
import { ariaKeyshortcuts, registerShortcut } from '@ui-sdk/react/shortcuts';
import { type RefObject, useCallback, useEffect, useRef, useState } from 'react';
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/components/library/accordion';
import { Badge } from '@/components/library/badge';
import { Button } from '@/components/library/button';
import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from '@/components/library/code-block';
import {
  DvAgent,
  DvClock,
  DvDrag,
  DvJson,
  DvRefresh,
  DvRotateLeft,
  DvSliders,
} from '@/components/library/dv-icons';
import { Input } from '@/components/library/input';
import { InputGroup, InputGroupItem } from '@/components/library/input-group';
import {
  Popover,
  PopoverBody,
  PopoverClose,
  PopoverContent,
  PopoverFooter,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/library/popover';
import { Separator } from '@/components/library/separator';
import { Tabs, TabsList, TabsTab, TabsTabIcon, TabsTabLabel } from '@/components/library/tabs';
import { getComponentIcon } from '@/lib/docs/component-icons';
import { getPreviewAgent, snapshotWithin } from '@/lib/preview/preview-agent';
import {
  createPreviewAgentHistory,
  type PreviewHistoryEntry,
} from '@/lib/preview/preview-agent-history';
import { cn } from '@/lib/utils';
import {
  ConsoleMoveHandle,
  ConsoleResizeHandle,
  ConsoleWindow,
  consoleViewportInset,
} from './preview-console-window';

type QueriedItem = { value: string; label: string };
type ConsoleView = 'ui' | 'history' | 'json';

type LastRun = {
  step: AgentStep;
  ok: boolean;
  summary: string;
};

const bottomRightAnchor = {
  getBoundingClientRect: () =>
    typeof window === 'undefined'
      ? new DOMRect(0, 0, 0, 0)
      : new DOMRect(
          window.innerWidth - consoleViewportInset,
          window.innerHeight - consoleViewportInset,
          0,
          0,
        ),
};

let closeActiveConsole: (() => void) | null = null;

function formatValue(val: unknown): string {
  if (val === null) return 'null';
  if (val === undefined) return 'undefined';
  if (typeof val === 'string') return `"${val}"`;
  if (Array.isArray(val)) return `[${val.map(formatValue).join(', ')}]`;
  if (typeof val === 'object') {
    try {
      return JSON.stringify(val);
    } catch {
      return String(val);
    }
  }
  return String(val);
}

/** Derives the target state key from a `set<Prop>` action name (e.g. `setOpen` -> `open`). */
function setterProperty(action: string): string | null {
  if (!action.startsWith('set') || action.length <= 3) return null;
  const third = action[3];
  if (third !== third.toUpperCase()) return null;
  return third.toLowerCase() + action.slice(4);
}

/** Coerces a free-form string draft to match the target state property's runtime type. */
function parseDraftArg(raw: string, current: unknown, control: AgentComponent): unknown {
  if (typeof current === 'boolean') return raw === 'true';
  const numeric =
    typeof current === 'number' ||
    (current === undefined && (typeof control.min === 'number' || typeof control.max === 'number'));
  if (numeric) {
    const parsed = Number(raw);
    return Number.isNaN(parsed) ? raw : parsed;
  }
  if (Array.isArray(current)) {
    try {
      return JSON.parse(raw);
    } catch {
      return raw
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    }
  }
  return raw;
}

function SnapshotJsonBlock({ controls }: { controls: AgentComponent[] }) {
  const json = JSON.stringify(controls, null, 2);
  return (
    <CodeBlock className="flex min-h-0 flex-auto flex-col">
      <CodeBlockHeader className="shrink-0">
        <CodeBlockTitle>snapshot.json</CodeBlockTitle>
        <CodeBlockCopyButton code={json} />
      </CodeBlockHeader>
      <CodeBlockContent code={json} lang="json" className="min-h-0 flex-auto" />
    </CodeBlock>
  );
}

export function PreviewAgentButton({
  stageRef,
  title,
}: {
  stageRef: RefObject<HTMLElement | null>;
  title: string;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [controls, setControls] = useState<AgentComponent[]>([]);
  const [itemsByRef, setItemsByRef] = useState<Record<string, QueriedItem[]>>({});
  const [choiceResults, setChoiceResults] = useState<
    Record<string, { items: QueriedItem[]; more?: number; error?: string }>
  >({});
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [lastRun, setLastRun] = useState<LastRun | null>(null);
  const [busy, setBusy] = useState(false);
  const [view, setView] = useState<ConsoleView>('ui');
  const [highlight, setHighlight] = useState<{
    rect: DOMRect;
    label: string;
  } | null>(null);
  const [historyNotice, setHistoryNotice] = useState<string>();
  const [historyEntries, setHistoryEntries] = useState<readonly PreviewHistoryEntry[]>([]);
  const [historyPosition, setHistoryPosition] = useState(0);
  const historyRef = useRef<ReturnType<typeof createPreviewAgentHistory> | null>(null);
  const highlightRef = useRef<HTMLDivElement>(null);
  const closeSelf = useCallback(() => {
    setHighlight(null);
    setOpen(false);
  }, []);

  // Only allow one Agent Console popover to stay open across the page at a time.
  useEffect(() => {
    if (!open) return;
    if (closeActiveConsole && closeActiveConsole !== closeSelf) {
      closeActiveConsole();
    }
    closeActiveConsole = closeSelf;
    return () => {
      if (closeActiveConsole === closeSelf) closeActiveConsole = null;
    };
  }, [open, closeSelf]);

  const hasHighlight = open && highlight !== null;
  useEffect(() => {
    const el = highlightRef.current;
    if (!el || !hasHighlight || !supportsTopLayer()) return;
    el.setAttribute('popover', 'manual');
    el.showPopover();
    return () => {
      if (el.matches(':popover-open')) el.hidePopover();
    };
  }, [hasHighlight]);

  const highlightByRef = useCallback((ref: string, label: string) => {
    const target = elementOf(ref);
    if (!target) {
      setHighlight(null);
      return;
    }
    const rect = target.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) {
      setHighlight(null);
      return;
    }
    setHighlight({ rect, label });
  }, []);

  const highlightControl = useCallback(
    (control: AgentComponent) =>
      highlightByRef(control.ref, `${control.component} · ${control.ref}`),
    [highlightByRef],
  );

  const refresh = useCallback(async () => {
    const next = snapshotWithin(stageRef.current);
    setControls(next);

    const agent = getPreviewAgent();
    const discovered: Record<string, QueriedItem[]> = {};
    await Promise.all(
      next.map(async (control) => {
        if (control.items?.length) {
          discovered[control.ref] = control.items;
          return;
        }
        if (control.actions.some((a) => a === 'setValue' || a === 'select')) {
          const res = await agent.query({ within: control.ref });
          if (Array.isArray(res) && res[0]?.items?.length) {
            discovered[control.ref] = res[0].items;
          }
        }
      }),
    );
    setItemsByRef(discovered);
  }, [stageRef]);

  // Keep the popover interactive above modal dialogs and immune to outside-press dismissal.
  useEffect(() => {
    if (!open) return;
    const el = contentRef.current;
    if (!el) return;
    return bindPersistentLayer(el);
  }, [open]);

  // Live updates from UI SDK observe (scoped to this stage) + portal/DOM mount changes.
  useEffect(() => {
    if (!open) return;
    void refresh();
    let timer: ReturnType<typeof setTimeout> | null = null;
    const scheduleRefresh = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        void refresh();
      }, 60);
    };

    const stopObserving = observe(scheduleRefresh, {
      within: () => stageRef.current,
      live: true,
    });
    const observer = new MutationObserver(scheduleRefresh);
    if (stageRef.current) {
      observer.observe(stageRef.current, { childList: true, subtree: true });
    }
    observer.observe(document.body, { childList: true });

    return () => {
      stopObserving();
      observer.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, [open, refresh, stageRef]);

  const runStep = async (step: AgentStep) => {
    setBusy(true);
    try {
      const res = await getPreviewAgent().act({ steps: [step] });
      const changed = res.steps[0]?.changes
        ?.map((c) => `${c.key}=${formatValue(c.value)}`)
        .join(', ');
      const appeared = res.appeared.length ? `+${res.appeared.length} appeared` : '';
      const summary = [changed, appeared].filter(Boolean).join(' · ') || 'Executed';
      setLastRun({
        step,
        ok: res.ok,
        summary: res.ok ? summary : (res.error?.message ?? 'Failed'),
      });
      await refresh();
      requestAnimationFrame(() => {
        void refresh();
      });
    } finally {
      setBusy(false);
    }
  };

  // Record human + agent changes scoped to this preview for its lifetime.
  useEffect(() => {
    const history = createPreviewAgentHistory(getPreviewAgent(), () => stageRef.current);
    historyRef.current = history;
    const sync = () => {
      setHistoryEntries([...history.entries()]);
      setHistoryPosition(history.position());
    };
    sync();
    const unsubscribe = history.subscribe(sync);
    return () => {
      unsubscribe();
      history.destroy();
      historyRef.current = null;
    };
  }, [stageRef]);

  // Keyboard shortcuts: Mod+Shift+A toggles the console for the focused preview; Mod+Z steps back.
  useEffect(() => {
    if (open) {
      const stopToggle = registerShortcut('mod+shift+a', closeSelf, {
        layer: () => contentRef.current,
        description: `Close agent console for ${title}`,
      });
      const stopUndo = registerShortcut(
        'mod+z',
        () => {
          const history = historyRef.current;
          if (!history || history.position() <= 0) return;
          void history.seek(history.position() - 1).then((failures) => {
            setHistoryNotice(failures.length ? 'Some changes could not be restored.' : undefined);
            return refresh();
          });
        },
        {
          layer: () => contentRef.current,
          when: () => (historyRef.current?.position() ?? 0) > 0,
          description: 'Undo last preview change',
        },
      );
      return () => {
        stopToggle();
        stopUndo();
      };
    }

    return registerShortcut('mod+shift+a', () => setOpen(true), {
      when: () => Boolean(stageRef.current?.contains(document.activeElement)),
      description: `Open agent console for ${title}`,
    });
  }, [closeSelf, open, refresh, stageRef, title]);

  const runHistoryAction = async (fn: () => Promise<readonly unknown[]> | Promise<void>) => {
    setBusy(true);
    try {
      const failures = await fn();
      setHistoryNotice(failures?.length ? 'Some changes could not be restored.' : undefined);
      await refresh();
    } finally {
      setBusy(false);
    }
  };

  const hasAgentHistory = historyEntries.some(
    (entry, index) => index < historyPosition && entry.source === 'agent' && !entry.reverted,
  );

  return (
    <Popover
      open={open}
      onOpenChange={(next) => (next ? setOpen(true) : closeSelf())}
      dismissible={false}
      modal={false}
    >
      <PopoverTrigger
        variant={open ? 'secondary' : 'ghost'}
        size={'sm'}
        aria-label={`Agent console for ${title}`}
        aria-keyshortcuts={ariaKeyshortcuts('mod+shift+a')}
      >
        {' '}
        <DvAgent aria-hidden="true" />
        Agent
      </PopoverTrigger>
      <ConsoleWindow className="contents">
        {(box) => (
          <PopoverContent
            ref={contentRef}
            anchor={bottomRightAnchor}
            side="top"
            align="end"
            sideOffset={0}
            data-agent-hidden=""
            data-console-window=""
            data-console-sized={box.width ? '' : undefined}
            style={
              box.width
                ? {
                    width: box.width,
                    height: box.height,
                    translate: `${box.x + box.width - window.innerWidth + consoleViewportInset}px ${box.y + box.height - window.innerHeight + consoleViewportInset}px`,
                  }
                : undefined
            }
            className="w-[min(30rem,calc(100vw-2rem))] max-h-[min(72dvh,var(--available-height,100dvh))] p-0 text-xs data-[console-sized]:max-h-[calc(100dvh-2rem)] data-[console-sized]:max-w-[calc(100vw-2rem)]"
          >
            <ConsoleResizeHandle
              type="button"
              aria-label="Resize Agent Console from top left"
              title="Drag or use arrow keys to resize"
              className="absolute -top-1 -left-1 z-10 size-4 rounded-tl-lg border-t-2 border-l-2 border-muted-foreground hover:border-foreground focus-visible:outline-2"
            />
            <PopoverClose />
            <PopoverHeader
              separator
              className="flex-row flex-wrap items-center justify-between gap-2 bg-muted/25 py-2.5 pe-10"
            >
              <div className="flex shrink-0 items-center gap-1.5">
                <ConsoleMoveHandle
                  type="button"
                  aria-label="Move Agent Console"
                  title="Drag or use arrow keys to move. Double-click to reset."
                  className="grid size-6 shrink-0 place-items-center rounded-md text-muted-foreground hover:bg-muted focus-visible:outline-2 active:cursor-grabbing"
                >
                  <DvDrag aria-hidden="true" className="pointer-events-none size-3.5" />
                </ConsoleMoveHandle>
                <PopoverTitle className="whitespace-nowrap text-xs font-semibold">
                  Agent Console
                </PopoverTitle>
                <Badge size="sm" variant="soft" icon={null}>
                  {controls.length}
                </Badge>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <Tabs value={view} onValueChange={(v) => setView(v as ConsoleView)}>
                  <TabsList variant="pill" size="xs" aria-label="Agent console view">
                    <TabsTab value="ui">
                      <TabsTabIcon>
                        <DvSliders aria-hidden="true" />
                      </TabsTabIcon>
                      <TabsTabLabel>UI</TabsTabLabel>
                    </TabsTab>
                    <TabsTab value="history">
                      <TabsTabIcon>
                        <DvClock aria-hidden="true" />
                      </TabsTabIcon>
                      <TabsTabLabel>
                        History{historyEntries.length > 0 ? ` (${historyEntries.length})` : ''}
                      </TabsTabLabel>
                    </TabsTab>
                    <TabsTab value="json">
                      <TabsTabIcon>
                        <DvJson aria-hidden="true" />
                      </TabsTabIcon>
                      <TabsTabLabel>JSON</TabsTabLabel>
                    </TabsTab>
                  </TabsList>
                </Tabs>
                <Button
                  size="icon-xs"
                  variant="ghost"
                  aria-label="Refresh controls"
                  title="Refresh controls"
                  className="text-muted-foreground"
                  onClick={() => void refresh()}
                >
                  <DvRefresh />
                </Button>
              </div>
            </PopoverHeader>

            <PopoverBody
              className={cn(
                'min-h-0 flex-1 p-2.5',
                view === 'json' ? 'flex flex-col overflow-hidden' : 'space-y-2.5',
              )}
            >
              {view === 'json' ? (
                <SnapshotJsonBlock controls={controls} />
              ) : view === 'history' ? (
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1">
                      <Button
                        size="xs"
                        variant="secondary"
                        disabled={busy || !hasAgentHistory}
                        onClick={() =>
                          void runHistoryAction(
                            () => historyRef.current?.undoSource('agent') ?? Promise.resolve(),
                          )
                        }
                      >
                        <DvRotateLeft aria-hidden="true" />
                        Undo agent
                      </Button>
                      <Button
                        size="xs"
                        variant="ghost"
                        disabled={busy || historyPosition === 0}
                        onClick={() =>
                          void runHistoryAction(
                            () => historyRef.current?.seek(0) ?? Promise.resolve(),
                          )
                        }
                      >
                        Reset
                      </Button>
                    </div>
                    {historyEntries.length > 0 && (
                      <Button
                        size="xs"
                        variant="ghost"
                        disabled={busy}
                        onClick={() => {
                          historyRef.current?.clear();
                          setHistoryNotice(undefined);
                        }}
                      >
                        Clear
                      </Button>
                    )}
                  </div>

                  {historyNotice && (
                    <p role="status" className="text-xs text-muted-foreground">
                      {historyNotice}
                    </p>
                  )}
                  {historyEntries.length === 0 ? (
                    <p className="px-1 py-4 text-center text-muted-foreground">
                      Interact with the preview or run an action to record history.
                    </p>
                  ) : (
                    <div className="space-y-1">
                      {historyEntries.map((entry, index) => {
                        const applied = index < historyPosition && !entry.reverted;
                        return (
                          <Button
                            key={entry.id}
                            type="button"
                            variant="ghost"
                            size="xs"
                            disabled={busy || entry.readOnly}
                            onMouseEnter={() =>
                              highlightByRef(entry.ref, `${entry.label} · ${entry.ref}`)
                            }
                            onMouseLeave={() => setHighlight(null)}
                            onFocus={() =>
                              highlightByRef(entry.ref, `${entry.label} · ${entry.ref}`)
                            }
                            onBlur={() => setHighlight(null)}
                            onClick={() =>
                              void runHistoryAction(
                                () => historyRef.current?.seek(index + 1) ?? Promise.resolve(),
                              )
                            }
                            className={cn(
                              'h-auto w-full justify-between gap-2 rounded-md border px-2 py-1.5 text-start text-[11px] font-normal',
                              applied
                                ? 'border-border bg-card text-foreground'
                                : 'border-transparent bg-muted/30 text-muted-foreground opacity-65',
                            )}
                          >
                            <span className="flex min-w-0 items-center gap-1.5">
                              <span
                                className={cn(
                                  'size-1.5 shrink-0 rounded-full',
                                  entry.reverted
                                    ? 'bg-muted-foreground/40'
                                    : applied
                                      ? 'bg-emerald-500'
                                      : 'bg-muted-foreground/50',
                                )}
                              />
                              <span className="truncate">{describeEntry(entry)}</span>
                            </span>
                            <Badge size="sm" variant="soft" icon={null}>
                              {entry.source}
                            </Badge>
                          </Button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : controls.length === 0 ? (
                <p className="px-1 py-4 text-center text-muted-foreground">
                  No UI SDK agent controls detected in this preview.
                </p>
              ) : (
                <Accordion
                  variant="grouped"
                  multiple
                  defaultValue={controls.slice(0, 2).map((c) => c.ref)}
                >
                  {controls.map((control) => {
                    const {
                      ref,
                      component,
                      label,
                      actions,
                      items: inlineItems,
                      buttons,
                      text,
                      row,
                      confirm,
                      offPage: _offPage,
                      source: _source,
                      ...state
                    } = control;

                    const choiceResult = choiceResults[ref];
                    const choices = inlineItems?.length ? inlineItems : (itemsByRef[ref] ?? []);
                    const items = choiceResult?.items ?? choices;
                    const searchKey = `${ref}:choice-search`;
                    const argsKey = `${ref}:action-args`;
                    const entries = Object.entries(state).filter(([, v]) => v !== undefined);
                    const valueSetters: Array<{ action: string; prop: string; current: unknown }> =
                      [];
                    const directActions: Array<{ key: string; label: string; step: AgentStep }> =
                      [];

                    let canPress = false;
                    for (const action of actions) {
                      if (action === 'press') canPress = true;
                      const prop = setterProperty(action);
                      if (prop) {
                        const current = control[prop];
                        if (typeof current === 'boolean') {
                          directActions.push({
                            key: `${action}(${!current})`,
                            label: `${action}(${!current})`,
                            step: { ref, action, args: [!current] },
                          });
                        } else {
                          valueSetters.push({ action, prop, current });
                        }
                        continue;
                      }

                      directActions.push({
                        key: action,
                        label: `${action}()`,
                        step: { ref, action },
                      });
                    }

                    const ComponentIcon = getComponentIcon(component);

                    return (
                      <AccordionItem
                        key={ref}
                        value={ref}
                        onMouseEnter={() => highlightControl(control)}
                        onMouseLeave={() => setHighlight(null)}
                        onFocus={() => highlightControl(control)}
                        onBlur={() => setHighlight(null)}
                      >
                        <AccordionTrigger className="py-2 text-xs">
                          <span className="flex min-w-0 flex-1 items-center justify-between gap-2 pe-2">
                            <span className="flex min-w-0 items-center gap-1.5">
                              <Badge
                                size="sm"
                                variant="soft"
                                icon={
                                  ComponentIcon ? (
                                    <ComponentIcon
                                      aria-hidden="true"
                                      className="scale-110 text-foreground"
                                    />
                                  ) : null
                                }
                              >
                                {component}
                              </Badge>
                              <span className="truncate font-medium text-foreground">
                                {label ?? ref}
                              </span>
                            </span>
                            <code className="shrink-0 font-mono text-[10px] text-muted-foreground">
                              {ref}
                            </code>
                          </span>
                        </AccordionTrigger>
                        <AccordionPanel>
                          <div className="space-y-2.5 text-xs">
                            {text && text.length > 0 && (
                              <div className="space-y-0.5 rounded-md bg-muted/40 px-2 py-1.5 text-[11px] text-muted-foreground">
                                {text.map((line) => (
                                  <p key={line} className="m-0 leading-snug">
                                    {line}
                                  </p>
                                ))}
                              </div>
                            )}

                            {row && (
                              <p className="m-0 truncate text-[11px] text-muted-foreground">
                                row: <span className="text-foreground">{row}</span>
                              </p>
                            )}

                            {confirm && (
                              <p className="m-0 text-[11px] text-amber-600 dark:text-amber-400">
                                confirm: {confirm}
                              </p>
                            )}

                            {entries.length > 0 && (
                              <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px]">
                                {entries.map(([key, val]) => (
                                  <span key={key} className="text-muted-foreground">
                                    {key}:{' '}
                                    <span className="text-foreground">{formatValue(val)}</span>
                                  </span>
                                ))}
                              </div>
                            )}

                            {valueSetters.map(({ action, prop, current }) => {
                              if (prop === 'value' && (choices.length > 0 || choiceResult)) {
                                return (
                                  <div key={action} className="space-y-1">
                                    <div className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                                      {action}
                                    </div>
                                    <form
                                      className="flex gap-1"
                                      onSubmit={async (event) => {
                                        event.preventDefault();
                                        const text = drafts[searchKey]?.trim();
                                        setBusy(true);
                                        try {
                                          const result = await getPreviewAgent().query({
                                            within: ref,
                                            text,
                                          });
                                          const match = Array.isArray(result)
                                            ? result[0]
                                            : undefined;
                                          setChoiceResults((prev) => ({
                                            ...prev,
                                            [ref]: {
                                              items: match?.items ?? [],
                                              more:
                                                typeof match?.more === 'number'
                                                  ? match.more
                                                  : undefined,
                                              error: Array.isArray(result)
                                                ? undefined
                                                : result.error,
                                            },
                                          }));
                                        } finally {
                                          setBusy(false);
                                        }
                                      }}
                                    >
                                      <Input
                                        size="xs"
                                        value={drafts[searchKey] ?? ''}
                                        onValueChange={(value) =>
                                          setDrafts((prev) => ({ ...prev, [searchKey]: value }))
                                        }
                                        aria-label={`Search choices for ${label ?? ref}`}
                                        placeholder="Search choices"
                                        containerProps={{ className: 'min-w-0 flex-1' }}
                                      />
                                      <Button
                                        type="submit"
                                        size="xs"
                                        variant="secondary"
                                        disabled={busy}
                                      >
                                        Search
                                      </Button>
                                    </form>
                                    {choiceResult && (
                                      <p role="status" className="text-muted-foreground">
                                        {choiceResult.error ??
                                          (items.length === 0 ? 'No matching choices.' : '')}
                                        {Boolean(choiceResult.more) &&
                                          ` ${choiceResult.more} more choices. Refine your search.`}
                                      </p>
                                    )}
                                    <div className="flex flex-wrap gap-1">
                                      {items.map((item) => {
                                        const selected =
                                          current === item.value ||
                                          (Array.isArray(current) && current.includes(item.value));
                                        return (
                                          <Button
                                            key={item.value}
                                            size="xs"
                                            variant={selected ? 'primary' : 'outline'}
                                            disabled={busy}
                                            onClick={() => {
                                              const nextArg = Array.isArray(current)
                                                ? control.multiple
                                                  ? selected
                                                    ? current.filter((v) => v !== item.value)
                                                    : [...current, item.value]
                                                  : selected
                                                    ? []
                                                    : [item.value]
                                                : item.value;
                                              void runStep({ ref, action, args: [nextArg] });
                                            }}
                                          >
                                            {item.label}
                                          </Button>
                                        );
                                      })}
                                    </div>
                                  </div>
                                );
                              }

                              const draftKey = `${ref}:${action}`;
                              const draft =
                                drafts[draftKey] ??
                                (current == null
                                  ? ''
                                  : typeof current === 'object'
                                    ? JSON.stringify(current)
                                    : String(current));

                              return (
                                <form
                                  key={action}
                                  className="flex w-full items-center"
                                  onSubmit={(e) => {
                                    e.preventDefault();
                                    void runStep({
                                      ref,
                                      action,
                                      args: [parseDraftArg(draft, current, control)],
                                    });
                                  }}
                                >
                                  <InputGroup size="xs" className="w-full" aria-label={action}>
                                    <InputGroupItem grow>
                                      <Input
                                        size="xs"
                                        variant="outline"
                                        value={draft}
                                        onValueChange={(val) =>
                                          setDrafts((prev) => ({ ...prev, [draftKey]: val }))
                                        }
                                        placeholder={`${prop}...`}
                                        aria-label={`${action} for ${label ?? ref}`}
                                      />
                                    </InputGroupItem>
                                    <InputGroupItem>
                                      <Button
                                        type="submit"
                                        size="xs"
                                        variant="secondary"
                                        disabled={busy}
                                      >
                                        {action}
                                      </Button>
                                    </InputGroupItem>
                                  </InputGroup>
                                </form>
                              );
                            })}

                            {buttons && buttons.length > 0 && canPress && (
                              <div className="space-y-1">
                                <div className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                                  Buttons
                                </div>
                                <div className="flex flex-wrap gap-1">
                                  {buttons.map((btnLabel) => (
                                    <Button
                                      key={btnLabel}
                                      size="xs"
                                      variant="outline"
                                      disabled={busy}
                                      onClick={() =>
                                        void runStep({ ref, action: 'press', args: [btnLabel] })
                                      }
                                    >
                                      {btnLabel}
                                    </Button>
                                  ))}
                                </div>
                              </div>
                            )}

                            {directActions.length > 0 && (
                              <>
                                <Separator />
                                <Input
                                  size="xs"
                                  value={drafts[argsKey] ?? ''}
                                  onValueChange={(value) =>
                                    setDrafts((prev) => ({ ...prev, [argsKey]: value }))
                                  }
                                  aria-label={`Optional JSON arguments for ${label ?? ref}`}
                                  placeholder='Arguments as JSON, e.g. ["next"]'
                                />
                                <div className="flex flex-wrap gap-1">
                                  {directActions.map(({ key, label: actionLabel, step }) => (
                                    <Button
                                      key={key}
                                      size="xs"
                                      variant="secondary"
                                      disabled={busy}
                                      className="font-mono"
                                      onClick={() => {
                                        const raw = drafts[argsKey]?.trim();
                                        if (!raw || step.args) {
                                          void runStep(step);
                                          return;
                                        }
                                        try {
                                          const args: unknown = JSON.parse(raw);
                                          if (!Array.isArray(args)) throw new Error();
                                          void runStep({ ...step, args });
                                        } catch {
                                          setLastRun({
                                            step,
                                            ok: false,
                                            summary: 'Arguments must be a JSON array.',
                                          });
                                        }
                                      }}
                                    >
                                      {actionLabel}
                                    </Button>
                                  ))}
                                </div>
                              </>
                            )}
                          </div>
                        </AccordionPanel>
                      </AccordionItem>
                    );
                  })}
                </Accordion>
              )}
            </PopoverBody>

            {lastRun && (
              <PopoverFooter className="justify-between py-2 font-mono text-[10px]">
                <div className="flex min-w-0 items-center gap-1.5">
                  <span
                    className={cn(
                      'size-1.5 shrink-0 rounded-full',
                      lastRun.ok ? 'bg-emerald-500' : 'bg-destructive',
                    )}
                  />
                  <code className="truncate text-foreground">{JSON.stringify(lastRun.step)}</code>
                </div>
                <span className="shrink-0 text-muted-foreground">{lastRun.summary}</span>
              </PopoverFooter>
            )}
          </PopoverContent>
        )}
      </ConsoleWindow>
      {open && highlight && (
        <div
          ref={highlightRef}
          data-agent-hidden=""
          aria-hidden="true"
          style={{
            left: `${highlight.rect.left - 3}px`,
            top: `${highlight.rect.top - 3}px`,
            width: `${highlight.rect.width + 6}px`,
            height: `${highlight.rect.height + 6}px`,
          }}
          className="pointer-events-none fixed inset-auto z-[9999] m-0 overflow-visible rounded-xl border-0 bg-primary/10 p-0 ring-2 ring-primary transition-[left,top,width,height] duration-150 ease-out motion-reduce:transition-none"
        >
          <Badge
            variant="solid"
            size="sm"
            icon={null}
            className="absolute -top-7 start-0 w-max max-w-none bg-primary text-primary-foreground font-mono"
          >
            {highlight.label}
          </Badge>
        </div>
      )}
    </Popover>
  );
}

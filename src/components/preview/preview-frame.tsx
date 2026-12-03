'use client';

import { Slider, SliderControl, SliderThumb, SliderTrack } from '@ui-sdk/react/slider';
import { RotateCcw } from 'lucide-react';
import { Fragment, type ReactNode, useEffect, useId, useRef, useState } from 'react';
import { DocsThemeControls } from '@/components/docs/docs-header-actions';
import { Button } from '@/components/library/button';
import { DvMonitor, DvPhone, DvTablet } from '@/components/library/dv-icons';
import { Separator } from '@/components/library/separator';
import { Tabs, TabsList, TabsTab, TabsTabIcon, TabsTabLabel } from '@/components/library/tabs';
import { PreviewAgentButton } from '@/components/preview/preview-agent-inspector';

const VIEWPORTS = [
  { id: 'desktop', label: 'Desktop', size: 100, icon: DvMonitor },
  { id: 'tablet', label: 'Tablet', size: 50, icon: DvTablet },
  { id: 'mobile', label: 'Mobile', size: 0, icon: DvPhone },
] as const;

const MOBILE_QUERIES = new Set([
  '(max-width: 640px) and (pointer: coarse)',
  '(pointer: coarse)',
  '(max-width: 640px)',
]);

let matchMediaPatched = false;
let activeStageWidth: number | null = null;

function patchPreviewMatchMedia() {
  if (matchMediaPatched || typeof window === 'undefined') return;
  matchMediaPatched = true;

  const nativeMatchMedia = window.matchMedia.bind(window);
  window.matchMedia = (query: string) => {
    const mql = nativeMatchMedia(query);
    if (!MOBILE_QUERIES.has(query)) return mql;
    return new Proxy(mql, {
      get(target, prop) {
        if (prop === 'matches' && activeStageWidth !== null) {
          return activeStageWidth <= 640;
        }
        const value = Reflect.get(target, prop, target);
        return typeof value === 'function' ? value.bind(target) : value;
      },
    });
  };
}

/** Renders one example inline in a resizable container-query stage using UI SDK's Slider primitive. */
export function PreviewFrame({
  children,
  usage,
  title,
}: {
  children: ReactNode;
  usage: ReactNode;
  title: string;
}) {
  const stageId = useId();
  const stageRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState(100);
  const [revision, setRevision] = useState(0);
  const activeViewport = size <= 25 ? 'mobile' : size <= 65 ? 'tablet' : 'desktop';
  const frameWidth = `calc(min(390px, 100%) + (100% - min(390px, 100%)) * ${size / 100})`;

  useEffect(() => {
    patchPreviewMatchMedia();
  }, []);

  const syncStageWidth = () => {
    const el = stageRef.current;
    if (el) activeStageWidth = el.getBoundingClientRect().width;
  };

  const handleSizeChange = (next: number) => {
    setSize(next);
    const el = stageRef.current;
    if (!el) return;
    const wasMobile = activeStageWidth !== null && activeStageWidth <= 640;
    requestAnimationFrame(() => {
      const width = el.getBoundingClientRect().width;
      activeStageWidth = width;
      if (wasMobile !== width <= 640) {
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      }
    });
  };

  return (
    <Slider<number>
      min={0}
      max={100}
      value={size}
      onValueChange={handleSizeChange}
      className="group/preview not-prose min-w-0 rounded-xl bg-muted p-2"
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <Tabs
          value={activeViewport}
          onValueChange={(next) => {
            const target = VIEWPORTS.find((v) => v.id === next);
            if (target) handleSizeChange(target.size);
          }}
        >
          <TabsList variant="compact" size="sm" aria-label="Preview viewport">
            {VIEWPORTS.map(({ id, label, icon: Icon }) => (
              <TabsTab key={id} value={id} aria-label={`${label} preview`}>
                <TabsTabIcon>
                  <Icon />
                </TabsTabIcon>
                <TabsTabLabel>{label}</TabsTabLabel>
              </TabsTab>
            ))}
          </TabsList>
        </Tabs>
        <div className="flex items-center gap-2" data-agent-hidden="">
          {usage}

          <PreviewAgentButton stageRef={stageRef} title={title} />
          <DocsThemeControls stageRef={stageRef} />
        </div>
      </div>
      <div className="relative w-full min-w-0">
        <div
          id={stageId}
          data-preview-stage=""
          ref={stageRef}
          style={{ width: frameWidth }}
          onPointerDownCapture={syncStageWidth}
          onTouchStartCapture={syncStageWidth}
          onFocusCapture={syncStageWidth}
          className="example-stage relative overflow-hidden rounded-lg dark:bg-background bg-card/55 text-foreground shadow-sm ring-1 ring-border group-data-dragging/preview:pointer-events-none group-data-dragging/preview:select-none"
        >
          <Fragment key={revision}>{children}</Fragment>
          <Button
            className="absolute end-2 top-2 z-20 text-muted-foreground"
            data-agent-hidden=""
            variant="ghost"
            size="icon-xs"
            aria-label={`Reload ${title} preview`}
            title="Reload preview"
            onClick={() => {
              syncStageWidth();
              setRevision((value) => value + 1);
            }}
          >
            <RotateCcw aria-hidden="true" />
          </Button>
        </div>
        <SliderControl className="pointer-events-none absolute inset-y-0 start-[min(390px,100%)] end-0 hidden sm:block">
          <SliderTrack className="relative size-full">
            <SliderThumb
              aria-label={`Resize ${title} preview`}
              onDoubleClick={() => handleSizeChange(100)}
              className="group/handle pointer-events-auto absolute inset-y-0 z-10 flex w-4 -translate-x-1/2 cursor-ew-resize touch-none select-none items-center justify-center outline-none rtl:translate-x-1/2"
            >
              <Separator
                orientation="vertical"
                className="pointer-events-none absolute inset-y-0 left-1/2 h-full -translate-x-1/2 transition-colors group-data-dragging/preview:via-primary"
              />
              <span
                aria-hidden="true"
                className="relative z-10 h-12 w-1.5 rounded-full bg-muted-foreground transition-colors group-hover/handle:bg-muted-foreground/70 group-has-focus-visible/handle:bg-primary group-data-dragging/preview:bg-primary"
              />
            </SliderThumb>
          </SliderTrack>
        </SliderControl>
      </div>
    </Slider>
  );
}

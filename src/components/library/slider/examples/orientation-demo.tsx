'use client';

import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
} from '@/components/library/slider';

export function SliderOrientationDemo() {
  return (
    <div className="flex w-full h-90 max-w-lg  flex-wrap items-end justify-center gap-8">
      <Slider orientation="vertical" defaultValue={65}>
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
            <SliderThumb aria-label="Bass level" render={<span />} className="group/thumb">
              {(state) => (
                <span
                  data-slot="output"
                  className="pointer-events-none absolute -top-2 start-1/2 -translate-x-1/2 -translate-y-full rounded-lg border border-border bg-popover px-1.5 py-0.5 text-xs font-medium tabular-nums text-popover-foreground opacity-0 shadow-sm scale-95 transition-[opacity,scale] duration-150 ease-out group-hover/thumb:scale-100 group-hover/thumb:opacity-100 group-has-focus-visible/thumb:scale-100 group-has-focus-visible/thumb:opacity-100 group-data-dragging/thumb:scale-100 group-data-dragging/thumb:opacity-100 motion-reduce:transition-none"
                >
                  {state.thumbValue}%
                </span>
              )}
            </SliderThumb>
          </SliderTrack>
        </SliderControl>
      </Slider>
      <Slider variant="cell" orientation="vertical" defaultValue={65}>
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
            <SliderThumb aria-label="Bass level (cell)" render={<span />} className="group/thumb">
              {(state) => (
                <span
                  data-slot="output"
                  className="pointer-events-none absolute -top-2 start-1/2 -translate-x-1/2 -translate-y-full rounded-lg border border-border bg-popover px-1.5 py-0.5 text-xs font-medium tabular-nums text-popover-foreground opacity-0 shadow-sm scale-95 transition-[opacity,scale] duration-150 ease-out group-hover/thumb:scale-100 group-hover/thumb:opacity-100 group-has-focus-visible/thumb:scale-100 group-has-focus-visible/thumb:opacity-100 group-data-dragging/thumb:scale-100 group-data-dragging/thumb:opacity-100 motion-reduce:transition-none"
                >
                  {state.thumbValue}%
                </span>
              )}
            </SliderThumb>
          </SliderTrack>
        </SliderControl>
      </Slider>
    </div>
  );
}

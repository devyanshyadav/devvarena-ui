'use client';

import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
} from '@/components/library/slider';

export function SliderTooltipDemo() {
  return (
    <div className="grid w-full max-w-lg gap-4">
      <Slider variant="cell" defaultValue={45}>
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
            <SliderThumb aria-label="Brightness" render={<span />} className="group/thumb">
              {(state) => (
                <span
                  data-slot="output"
                  className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full rounded-md border border-border bg-popover px-1.5 py-0.5 text-xs font-medium tabular-nums text-popover-foreground opacity-0 shadow-sm scale-95 transition-[opacity,scale] duration-150 ease-out group-hover/thumb:scale-100 group-hover/thumb:opacity-100 group-has-focus-visible/thumb:scale-100 group-has-focus-visible/thumb:opacity-100 group-data-dragging/thumb:scale-100 group-data-dragging/thumb:opacity-100 motion-reduce:transition-none"
                >
                  {state.thumbValue}
                </span>
              )}
            </SliderThumb>
          </SliderTrack>
        </SliderControl>
      </Slider>
    </div>
  );
}

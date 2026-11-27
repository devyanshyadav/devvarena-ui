'use client';

import { Slider } from '@/components/library/slider';

export function SliderVariantsDemo() {
  return (
    <div className="grid w-full max-w-xl gap-8">
      <Slider
        variant="pill"
        label="Playback volume"
        defaultValue={68}
        format={(value) => `${value}%`}
      />
      <Slider
        variant="cell"
        label="Screen brightness"
        defaultValue={54}
        format={(value) => `${value}%`}
      />
    </div>
  );
}

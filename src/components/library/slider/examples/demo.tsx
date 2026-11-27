'use client';

import { Slider } from '@/components/library/slider';

const themes = ['System', 'Light', 'Dark'];
const marks = [100, 200, 300, 400, 500, 600, 700, 800, 900];

function SliderControls() {
  return (
    <div className="w-full space-y-3">
      <Slider variant="pill" label="Label (pill)" defaultValue={537} max={1000} name="label" />
      <Slider
        variant="pill"
        label="Weight (pill)"
        defaultValue={400}
        min={100}
        max={900}
        marks={marks}
        name="weight"
      />
      <Slider
        variant="cell"
        label="Slant (cell)"
        defaultValue={35}
        max={100}
        marks={[10, 20, 30, 40, 50, 60, 70, 80, 90]}
        name="slant"
      />
      <Slider
        variant="cell"
        label="Theme (cell)"
        defaultValue={0}
        max={2}
        step={1}
        format={(value) => themes[value]}
        name="theme"
      />
    </div>
  );
}

export function SliderDemo() {
  return (
    <div className="w-full max-w-2xl">
      <SliderControls />
    </div>
  );
}

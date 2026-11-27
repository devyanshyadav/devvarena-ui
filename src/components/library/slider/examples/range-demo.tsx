'use client';

import { useState } from 'react';
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from '@/components/library/number-input';
import { Slider } from '@/components/library/slider';

function spreadValues(count: number): number[] {
  if (count <= 1) return [50];
  return Array.from({ length: count }, (_, i) => Math.round(((i + 1) / (count + 1)) * 100));
}

export function SliderRangeDemo() {
  const [values, setValues] = useState<number[]>(() => spreadValues(3));

  const updateCount = (next: number | null) => {
    if (next == null) return;
    const clamped = Math.max(1, Math.min(6, Math.round(next)));
    setValues((current) => {
      if (clamped === current.length) return current;
      return spreadValues(clamped);
    });
  };

  return (
    <div className="grid w-full max-w-lg gap-4">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-foreground">Thumbs</span>
        <NumberInput
          aria-label="Number of thumbs"
          value={values.length}
          onValueChange={updateCount}
          min={1}
          max={6}
          step={1}
          size="sm"
          className="w-28"
        >
          <NumberInputGroup>
            <NumberInputDecrement />
            <NumberInputControl />
            <NumberInputIncrement />
          </NumberInputGroup>
        </NumberInput>
      </div>
      <Slider
        variant="pill"
        label="Pill range"
        value={values}
        onValueChange={setValues}
        step={5}
        minStepsBetweenThumbs={1}
      />
      <Slider
        variant="cell"
        label="Cell range"
        value={values}
        onValueChange={setValues}
        step={5}
        minStepsBetweenThumbs={1}
      />
    </div>
  );
}

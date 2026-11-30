'use client';

import { Pipette } from 'lucide-react';
import { useState } from 'react';
import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerAreaThumb,
  ColorPickerEyeDropper,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerSliderThumb,
  ColorPickerSwatch,
  ColorPickerSwatches,
  ColorPickerSwatchItem,
} from '@/components/library/color-picker';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/devvarena-ui';

const presets = ['#ef4444', '#eab308', '#22c55e', '#0ea5e9', '#6366f1'];

export function ColorPickerSizesDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');

  return (
    <ExampleSizeLayout label="Color picker size" size={size} onSizeChange={setSize}>
      <ColorPicker aria-label="Accent color" defaultValue="#0ea5e9" size={size}>
        <ColorPickerArea aria-label="Saturation and brightness">
          <ColorPickerAreaThumb />
        </ColorPickerArea>
        <ColorPickerSlider channel="hue" aria-label="Hue">
          <ColorPickerSliderThumb />
        </ColorPickerSlider>
        <div className="flex items-center gap-2">
          <ColorPickerSwatch />
          <ColorPickerInput aria-label="Color value" />
          <ColorPickerEyeDropper aria-label="Pick color from screen">
            <Pipette aria-hidden="true" />
          </ColorPickerEyeDropper>
        </div>
        <ColorPickerSwatches aria-label="Preset colors">
          {presets.map((color) => (
            <ColorPickerSwatchItem key={color} value={color} />
          ))}
        </ColorPickerSwatches>
      </ColorPicker>
    </ExampleSizeLayout>
  );
}

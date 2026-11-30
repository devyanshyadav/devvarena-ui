'use client';

import { Pipette } from 'lucide-react';
import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerAreaCanvas,
  ColorPickerAreaThumb,
  ColorPickerChannelInput,
  ColorPickerEyeDropper,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerSliderThumb,
  ColorPickerSwatch,
  ColorPickerSwatches,
  ColorPickerSwatchItem,
} from '@/components/library/color-picker';

const colors = [
  '#ef4444',
  '#f97316',
  '#eab308',
  '#22c55e',
  '#0ea5e9',
  '#6366f1',
  '#a855f7',
  '#ec4899',
];

const channels = [
  { channel: 'hue', label: 'H' },
  { channel: 'saturation', label: 'S' },
  { channel: 'brightness', label: 'B' },
  { channel: 'alpha', label: 'A' },
] as const;

export function ColorPickerDemo() {
  return (
    <ColorPicker
      aria-label="Color picker parts"
      defaultValue="#0ea5e9"
      space="hsv"
      className="flex w-full max-w-3xl flex-wrap items-start gap-8"
    >
      <div className="flex w-64 max-w-full flex-col gap-2">
        <code className="text-xs text-muted-foreground">Area · canvas · thumb</code>
        <ColorPickerArea aria-label="Saturation and brightness">
          <ColorPickerAreaCanvas />
          <ColorPickerAreaThumb />
        </ColorPickerArea>
      </div>

      <div className="flex w-56 max-w-full flex-col gap-5">
        <div className="grid gap-2">
          <code className="text-xs text-muted-foreground">Hue slider</code>
          <ColorPickerSlider channel="hue" aria-label="Hue">
            <ColorPickerSliderThumb />
          </ColorPickerSlider>
        </div>
        <div className="grid gap-2">
          <code className="text-xs text-muted-foreground">Transparency slider</code>
          <ColorPickerSlider channel="alpha" aria-label="Transparency">
            <ColorPickerSliderThumb />
          </ColorPickerSlider>
        </div>
        <div className="grid gap-2">
          <code className="text-xs text-muted-foreground"> Color input</code>

          <ColorPickerInput id="color-value" aria-label="Color value" />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <code className="text-xs text-muted-foreground">Swatch</code>
        <ColorPickerSwatch />
      </div>

      <div className="flex flex-col gap-2">
        <code className="text-xs text-muted-foreground">Eyedropper</code>
        <ColorPickerEyeDropper
          aria-label="Pick color from screen"
          variant="secondary"
          className="self-start"
        >
          <Pipette aria-hidden="true" />
        </ColorPickerEyeDropper>
      </div>

      <div className="grid w-64 max-w-full gap-2">
        <code className="text-xs text-muted-foreground">Channel inputs</code>
        <div className="grid grid-cols-4 gap-2">
          {channels.map(({ channel, label }) => (
            <div
              key={channel}
              className="grid min-w-0 gap-1 text-center text-xs text-muted-foreground"
            >
              {label}
              <ColorPickerChannelInput channel={channel} aria-label={channel} variant="filled" />
            </div>
          ))}
        </div>
      </div>

      <div className="grid w-72 max-w-full gap-2">
        <code className="text-xs text-muted-foreground">Preset swatches</code>
        <ColorPickerSwatches aria-label="Preset colors">
          {colors.map((color) => (
            <ColorPickerSwatchItem key={color} value={color} />
          ))}
        </ColorPickerSwatches>
      </div>
    </ColorPicker>
  );
}

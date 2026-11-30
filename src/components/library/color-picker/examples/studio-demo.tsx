'use client';

import type { ColorFormat } from '@ui-sdk/react/color-picker';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectTrigger,
  SelectValue,
} from '@/components/library/select';

const presets = [
  '#ef4444',
  '#f97316',
  '#eab308',
  '#22c55e',
  '#0ea5e9',
  '#6366f1',
  '#a855f7',
  '#ec4899',
];

const formats = [
  { value: 'hex', label: 'HEX' },
  { value: 'srgb', label: 'RGB / RGBA' },
  { value: 'hsl', label: 'HSL / HSLA' },
  { value: 'hwb', label: 'HWB' },
  { value: 'lab', label: 'Lab' },
  { value: 'lch', label: 'LCH' },
  { value: 'oklab', label: 'OKLab' },
  { value: 'oklch', label: 'OKLCH' },
  { value: 'display-p3', label: 'Display P3' },
  { value: 'srgb-linear', label: 'Linear RGB' },
  { value: 'xyz-d65', label: 'XYZ D65' },
  { value: 'xyz-d50', label: 'XYZ D50' },
];

export function ColorPickerStudioDemo() {
  const [format, setFormat] = useState<ColorFormat>('hsl');

  return (
    <ColorPicker
      aria-label="Accent color"
      defaultValue="hsl(330 81% 58%)"
      space="hsl"
      format={format}
      className="w-full max-w-md gap-4 rounded-lg border border-border bg-card p-4 text-card-foreground shadow-sm sm:p-5"
    >
      <ColorPickerArea aria-label="Saturation and lightness">
        <ColorPickerAreaThumb className="rounded-sm" />
      </ColorPickerArea>

      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
        <ColorPickerEyeDropper aria-label="Pick color from screen">
          <Pipette aria-hidden="true" />
        </ColorPickerEyeDropper>
        <div className="grid min-w-0 gap-3">
          <ColorPickerSlider channel="hue" aria-label="Hue">
            <ColorPickerSliderThumb className="rounded-sm" />
          </ColorPickerSlider>
          <ColorPickerSlider channel="alpha" aria-label="Transparency">
            <ColorPickerSliderThumb className="rounded-sm" />
          </ColorPickerSlider>
        </div>
        <ColorPickerSwatch className="rounded-sm" />
      </div>

      <div className="grid grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] gap-2">
        <Select
          items={formats}
          value={format}
          onValueChange={(value) => setFormat(value as ColorFormat)}
        >
          <SelectTrigger aria-label="Color format" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent mobileTitle="Color format">
            {formats.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                <SelectItemText>{item.label}</SelectItemText>
                <SelectItemIndicator />
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <ColorPickerInput aria-label="Color value" className="w-full" />
      </div>

      <ColorPickerSwatches aria-label="Preset colors" className="grid grid-cols-8 gap-2">
        {presets.map((color) => (
          <ColorPickerSwatchItem
            key={color}
            value={color}
            className="size-full aspect-square rounded-sm"
          />
        ))}
      </ColorPickerSwatches>
    </ColorPicker>
  );
}

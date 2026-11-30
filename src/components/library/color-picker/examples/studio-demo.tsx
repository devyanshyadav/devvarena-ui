'use client';

import { formatColor, parseColor } from '@ui-sdk/core/color';
import type { ColorFormat } from '@ui-sdk/react/color-picker';
import { Pipette } from 'lucide-react';
import { useState } from 'react';
import { Clipboard, ClipboardIcon, ClipboardTrigger } from '@/components/library/clipboard';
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
import { InputGroup, InputGroupItem } from '@/components/library/input-group';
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
  const [value, setValue] = useState('hsl(330 81% 58%)');

  return (
    <ColorPicker
      aria-label="Accent color"
      value={value}
      onValueChange={setValue}
      space="hsl"
      format={format}
      className="w-full max-w-sm rounded-lg border border-border bg-card text-card-foreground shadow-sm"
    >
      <ColorPickerArea aria-label="Saturation and lightness" className={"rounded-b-none border-0"}>
        <ColorPickerAreaThumb />
      </ColorPickerArea>

      <div className='md:p-4 p-3 space-y-4'>
        <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
          <ColorPickerEyeDropper size="icon-md" aria-label="Pick color from screen">
            <Pipette aria-hidden="true" />
          </ColorPickerEyeDropper>
          <div className=" min-w-0 space-y-2">
            <ColorPickerSlider size='xs' channel="hue" aria-label="Hue">
              <ColorPickerSliderThumb />
            </ColorPickerSlider>
            <ColorPickerSlider size='xs' channel="alpha" aria-label="Transparency">
              <ColorPickerSliderThumb />
            </ColorPickerSlider>
          </div>
          <ColorPickerSwatch size={'md'} />
        </div>

        <Clipboard value={value} className="block w-full">
          <InputGroup size='sm' aria-label="Color format and value">
            <InputGroupItem className="w-26 shrink-0 ">
              <Select
                items={formats}
                size='sm'
                value={format}
                onValueChange={(next) => {
                  const color = parseColor(value);
                  if (!next || !color) return;
                  const nextFormat = next as ColorFormat;
                  setValue(formatColor(color, nextFormat));
                  setFormat(nextFormat);
                }}
              >
                <SelectTrigger aria-label="Color format" className="w-full text-nowrap">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent mobileTitle="Color format">
                  {formats.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      <SelectItemText className="text-nowrap">{item.label}</SelectItemText>
                      <SelectItemIndicator />
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </InputGroupItem>
            <InputGroupItem grow>
              <ColorPickerInput aria-label="Color value" className="w-full" />
            </InputGroupItem>
            <InputGroupItem>
              <ClipboardTrigger variant="ghost" size="icon-xs" aria-label="Copy color value">
                <ClipboardIcon />
              </ClipboardTrigger>
            </InputGroupItem>
          </InputGroup>
        </Clipboard>

        <ColorPickerSwatches aria-label="Preset colors" className="grid grid-cols-8 gap-2">
          {presets.map((color) => (
            <ColorPickerSwatchItem
              size='sm'
              key={color}
              value={color}
            />
          ))}
        </ColorPickerSwatches>
      </div>
    </ColorPicker>
  );
}

'use client';

import { Pipette } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/library/button';
import { Clipboard, ClipboardIcon, ClipboardTrigger } from '@/components/library/clipboard';
import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerAreaCanvas,
  ColorPickerAreaThumb,
  ColorPickerEyeDropper,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerSliderThumb,
  ColorPickerSwatch,
} from '@/components/library/color-picker';
import { InputGroup, InputGroupItem } from '@/components/library/input-group';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/library/popover';

export function ColorPickerPopoverDemo() {
  const [value, setValue] = useState('#ec4899');

  return (
    <ColorPicker
      aria-label="Accent color"
      value={value}
      onValueChange={setValue}
      className="w-full max-w-xs"
    >
      <InputGroup className='w-40 mx-auto' size="sm" aria-label="Accent color and copy action">
        <InputGroupItem>
          <Popover>
            <PopoverTrigger
              size="icon-md"
            >
              <ColorPickerSwatch className={"rounded-r-none"} size="sm" />
            </PopoverTrigger>
            <PopoverContent align="start" className="w-72">
              <div className="grid gap-3">
                <ColorPickerArea aria-label="Saturation and lightness">
                  <ColorPickerAreaCanvas />
                  <ColorPickerAreaThumb />
                </ColorPickerArea>
                <div className="flex items-center gap-2">
                  <ColorPickerEyeDropper aria-label="Pick color from screen">
                    <Pipette aria-hidden="true" />
                  </ColorPickerEyeDropper>
                  <div className="grid min-w-0 flex-1 gap-1">
                    <ColorPickerSlider size="xs" channel="hue" aria-label="Hue">
                      <ColorPickerSliderThumb />
                    </ColorPickerSlider>
                    <ColorPickerSlider size="xs" channel="alpha" aria-label="Transparency">
                      <ColorPickerSliderThumb />
                    </ColorPickerSlider>
                  </div>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </InputGroupItem>
        <InputGroupItem grow>
          <ColorPickerInput aria-label="Color value" className="w-full" />
        </InputGroupItem>
        <InputGroupItem>
          <Clipboard value={value} className="block">
            <ClipboardTrigger variant="ghost" size="icon-sm" aria-label="Copy color value">
              <ClipboardIcon />
            </ClipboardTrigger>
          </Clipboard>
        </InputGroupItem>
      </InputGroup>
    </ColorPicker>
  );
}

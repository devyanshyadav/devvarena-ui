'use client';

import type { ReactNode } from 'react';
import { Button } from '@/components/library/button';
import { InputGroup, InputGroupItem } from '@/components/library/input-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/library/select';
import { CaretLeftIcon, CaretRightIcon } from '@/components/library/soft-icons';
import type { StandardControlSize } from '@/lib/surface-inset';

const sizeItems: { value: StandardControlSize; label: string }[] = [
  { value: 'xs', label: 'Extra small (xs)' },
  { value: 'sm', label: 'Small (sm)' },
  { value: 'md', label: 'Medium (md)' },
  { value: 'lg', label: 'Large (lg)' },
];

type ExampleSizePickerProps = {
  label: string;
  size: StandardControlSize;
  onSizeChange: (size: StandardControlSize) => void;
};

function ExampleSizePicker({ label, size, onSizeChange }: ExampleSizePickerProps) {
  const currentIndex = sizeItems.findIndex((item) => item.value === size);
  const previous = sizeItems[currentIndex - 1];
  const next = sizeItems[currentIndex + 1];

  return (
    <InputGroup size="sm" aria-label={label} className="mx-auto w-fit max-w-full">
      <InputGroupItem>
        <Button
          variant="outline"
          size="icon-sm"
          aria-label="Previous size"
          disabled={!previous}
          onClick={() => previous && onSizeChange(previous.value)}
        >
          <CaretLeftIcon aria-hidden="true" className="rtl:rotate-180" />
        </Button>
      </InputGroupItem>
      <InputGroupItem>
        <Select
          items={sizeItems}
          popupStyle="joined"
          value={size}
          onValueChange={(next) => {
            if (next) onSizeChange(next);
          }}
          size="sm"
        >
          <SelectLabel placement="floating">Sizes</SelectLabel>
          <SelectTrigger aria-label={label} className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false} align="center">
            {sizeItems.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                <SelectItemText>{item.label}</SelectItemText>
                <SelectItemIndicator />
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </InputGroupItem>
      <InputGroupItem>
        <Button
          variant="outline"
          size="icon-sm"
          aria-label="Next size"
          disabled={!next}
          onClick={() => next && onSizeChange(next.value)}
        >
          <CaretRightIcon aria-hidden="true" className="rtl:rotate-180" />
        </Button>
      </InputGroupItem>
    </InputGroup>
  );
}

function ExampleSizeLayout({
  children,
  ...pickerProps
}: ExampleSizePickerProps & { children: ReactNode }) {
  return (
    <div className="grid w-full grid-rows-[auto_1fr] gap-8 pt-20 self-stretch">
      <ExampleSizePicker {...pickerProps} />
      <div className="grid min-w-0 place-items-center">{children}</div>
    </div>
  );
}

export { ExampleSizeLayout };

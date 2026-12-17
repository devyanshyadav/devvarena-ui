'use client';

import { useState } from 'react';
import { Calendar, type CalendarValue } from '@/components/library/calendar';
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from '@/components/library/number-input';

export function CalendarRangeDemo() {
  const [range, setRange] = useState<CalendarValue>(['2026-10-12', '2026-10-16']);
  const [months, setMonths] = useState(2);

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex items-center gap-2">
        <span className="text-xs font-medium text-muted-foreground">Months</span>
        <NumberInput
          aria-label="Months"
          size="sm"
          min={1}
          max={5}
          value={months}
          onValueChange={(nextValue) => {
            if (typeof nextValue === 'number' && Number.isFinite(nextValue)) {
              setMonths(Math.min(5, Math.max(1, Math.round(nextValue))));
            }
          }}
        >
          <NumberInputGroup className="w-28">
            <NumberInputDecrement />
            <NumberInputControl />
            <NumberInputIncrement />
          </NumberInputGroup>
        </NumberInput>
      </div>

      <Calendar
        mode="range"
        months={months}
        monthFormat="short"
        value={range}
        onValueChange={setRange}
      />

      <p className="text-xs text-muted-foreground">
        Range:{' '}
        <span className="font-medium text-foreground">
          {Array.isArray(range) && range.length === 2
            ? `${range[0]} → ${range[1]}`
            : 'Select start and end'}
        </span>
      </p>
    </div>
  );
}

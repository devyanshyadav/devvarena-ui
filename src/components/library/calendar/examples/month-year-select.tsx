'use client';

import { useState } from 'react';
import {
  Calendar,
  CalendarGrids,
  CalendarNext,
  CalendarPrevious,
  type ISOMonth,
} from '@/components/library/calendar';
import { InputGroup, InputGroupItem } from '@/components/library/input-group';
import { Select, SelectContent, SelectTrigger, SelectValue } from '@/components/library/select';

const MONTH_OPTIONS = Array.from({ length: 12 }, (_, index) => {
  const value = String(index + 1).padStart(2, '0');
  const label = new Intl.DateTimeFormat('en-US', { month: 'short' }).format(
    new Date(2026, index, 1),
  );
  return { value, label };
});

const YEAR_OPTIONS = Array.from({ length: 81 }, (_, index) => {
  const year = String(1950 + index);
  return { value: year, label: year };
});

export function CalendarMonthYearDemo() {
  const [month, setMonth] = useState<ISOMonth>('1995-06');
  const [yearPart, monthPart] = month.split('-') as [string, string];

  return (
    <Calendar
      defaultValue="1995-06-15"
      min="1950-01-01"
      max="2030-12-31"
      month={month}
      onMonthChange={(nextMonth) => setMonth(nextMonth)}
    >
      <div className="flex items-center justify-between gap-2">
        <CalendarPrevious />
        <InputGroup size="xs" aria-label="Month and year">
          <InputGroupItem>
            <Select
              items={MONTH_OPTIONS}
              value={monthPart}
              onValueChange={(nextMonthPart) => {
                if (nextMonthPart) setMonth(`${yearPart}-${nextMonthPart}` as ISOMonth);
              }}
            >
              <SelectTrigger aria-label="Month" className="w-22 px-2.5">
                <SelectValue />
              </SelectTrigger>
              <SelectContent />
            </Select>
          </InputGroupItem>
          <InputGroupItem>
            <Select
              items={YEAR_OPTIONS}
              value={yearPart}
              onValueChange={(nextYearPart) => {
                if (nextYearPart) setMonth(`${nextYearPart}-${monthPart}` as ISOMonth);
              }}
            >
              <SelectTrigger aria-label="Year" className="w-24 px-2.5 tabular-nums">
                <SelectValue />
              </SelectTrigger>
              <SelectContent />
            </Select>
          </InputGroupItem>
        </InputGroup>
        <CalendarNext />
      </div>
      <CalendarGrids />
    </Calendar>
  );
}

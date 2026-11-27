'use client';

import { useId, useState } from 'react';
import {
  DatePicker,
  DatePickerCalendar,
  DatePickerClear,
  DatePickerClose,
  DatePickerContent,
  DatePickerDescription,
  DatePickerField,
  DatePickerFooter,
  DatePickerHeader,
  DatePickerInput,
  DatePickerLayout,
  DatePickerPreset,
  DatePickerSidebar,
  DatePickerTitle,
  type DatePickerValue,
} from '@/components/library/date-picker';
import { CalendarIcon } from '@/components/library/soft-icons';

const presets: { label: string; value: [string, string] }[] = [
  { label: 'Today', value: ['2026-11-16', '2026-11-16'] },
  { label: 'Yesterday', value: ['2026-11-15', '2026-11-15'] },
  { label: 'Last 4 days', value: ['2026-11-13', '2026-11-16'] },
  { label: 'Last 10 days', value: ['2026-11-07', '2026-11-16'] },
  { label: 'This week', value: ['2026-11-16', '2026-11-22'] },
  { label: 'Last week', value: ['2026-11-09', '2026-11-15'] },
  { label: 'This month', value: ['2026-11-01', '2026-11-30'] },
];

function DatePickerRangeDemo() {
  const titleId = useId();
  const descriptionId = useId();
  const [applied, setApplied] = useState<DatePickerValue>(null);
  const [draft, setDraft] = useState<DatePickerValue>(null);
  const [open, setOpen] = useState(false);

  return (
    <DatePicker
      mode="range"
      months={2}
      pageBy="page"
      fixedWeeks
      locale="en-GB"
      today="2026-11-16"
      defaultMonth="2026-10"
      closeOnSelect={false}
      value={open ? draft : applied}
      onValueChange={open ? setDraft : setApplied}
      open={open}
      onOpenChange={(next) => {
        if (next) setDraft(applied);
        setOpen(next);
      }}
      className="w-full max-w-md"
    >
      <DatePickerField triggerLabel="Open range calendar" />
      <DatePickerContent
        align="center"
        size="sm"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
      >
        <DatePickerHeader>
          <DatePickerTitle id={titleId}>
            <CalendarIcon aria-hidden="true" className="size-4 text-muted-foreground" />
            Choose a date range
          </DatePickerTitle>
          <DatePickerDescription id={descriptionId}>
            Choose a start and end date or use a preset.
          </DatePickerDescription>
        </DatePickerHeader>
        <DatePickerLayout>
          <DatePickerSidebar>
            {presets.map(({ label, value }) => (
              <DatePickerPreset key={label} value={value}>
                {label}
              </DatePickerPreset>
            ))}
          </DatePickerSidebar>
          <DatePickerCalendar />
        </DatePickerLayout>
        <DatePickerFooter>
          <div className="grid min-w-0 flex-1 grid-cols-2 gap-2">
            <DatePickerInput size="sm" aria-label="Start date" placeholder="dd/mm/yyyy" />
            <DatePickerInput size="sm" end aria-label="End date" placeholder="dd/mm/yyyy" />
          </div>
          <DatePickerClear size="sm" variant="ghost">
            Clear
          </DatePickerClear>
          <DatePickerClose
            size={'sm'}
            variant={'secondary'}
            disabled={!Array.isArray(draft)}
            onClick={() => setApplied(draft)}
          >
            Apply range
          </DatePickerClose>
        </DatePickerFooter>
      </DatePickerContent>
    </DatePicker>
  );
}

export { DatePickerRangeDemo };

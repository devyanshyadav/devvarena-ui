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
  DatePickerLayout,
  DatePickerPreset,
  DatePickerSidebar,
  DatePickerTitle,
  type DatePickerValue,
} from '@/components/library/date-picker';
import { DvCalendar } from '@/components/library/dv-icons';
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from '@/components/library/number-input';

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
  const [months, setMonths] = useState(2);

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-3">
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
      <DatePicker
        mode="range"
        months={months}
        pageBy="page"
        fixedWeeks
        size="sm"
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
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
        >
          <DatePickerHeader>
            <DatePickerTitle id={titleId}>
              <DvCalendar aria-hidden="true" className="size-4 text-muted-foreground" />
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
            <span className="me-auto text-xs text-muted-foreground tabular-nums">
              {Array.isArray(draft) ? `${draft[0]} – ${draft[1]}` : 'Select start and end'}
            </span>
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
    </div>
  );
}

export { DatePickerRangeDemo };

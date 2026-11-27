'use client';

import { DatePicker, DatePickerContent, DatePickerField } from '@/components/library/date-picker';

function DatePickerStatesDemo() {
  return (
    <div className="grid w-full max-w-xs gap-3">
      <DatePicker disabled defaultValue="2026-11-16" className="flex gap-2">
        <DatePickerField
          startLabel="Unavailable delivery date"
          triggerLabel="Open unavailable delivery calendar"
        />
        <DatePickerContent />
      </DatePicker>
      <DatePicker readOnly defaultValue="2026-11-20" className="flex gap-2">
        <DatePickerField
          startLabel="Confirmed delivery date"
          triggerLabel="View confirmed delivery calendar"
        />
        <DatePickerContent />
      </DatePicker>
    </div>
  );
}

export { DatePickerStatesDemo };

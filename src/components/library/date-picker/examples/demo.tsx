'use client';

import { useId } from 'react';
import {
  DatePicker,
  DatePickerCalendar,
  DatePickerContent,
  DatePickerDescription,
  DatePickerField,
  DatePickerHeader,
  DatePickerLayout,
  DatePickerPreset,
  DatePickerSidebar,
  DatePickerTitle,
} from '@/components/library/date-picker';
import { CalendarIcon } from '@/components/library/soft-icons';

function DatePickerDemo() {
  const titleId = useId();
  const descriptionId = useId();
  return (
    <DatePicker defaultValue="2026-11-17" today="2026-11-16">
      <DatePickerField startLabel="Due date" triggerLabel="Open due date calendar" />
      <DatePickerContent aria-labelledby={titleId} aria-describedby={descriptionId}>
        <DatePickerHeader>
          <DatePickerTitle id={titleId}>
            <CalendarIcon aria-hidden="true" className="size-4 text-muted-foreground" />A date that
            works
          </DatePickerTitle>
          <DatePickerDescription id={descriptionId}>
            Choose a delivery day. Weekends are available.
          </DatePickerDescription>
        </DatePickerHeader>
        <DatePickerLayout>
          <DatePickerSidebar>
            <DatePickerPreset value="2026-11-16">Today</DatePickerPreset>
            <DatePickerPreset value="2026-11-17">Tomorrow</DatePickerPreset>
          </DatePickerSidebar>
          <DatePickerCalendar />
        </DatePickerLayout>
      </DatePickerContent>
    </DatePicker>
  );
}

export { DatePickerDemo };

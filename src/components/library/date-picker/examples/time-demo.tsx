'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import {
  DatePicker,
  DatePickerContent,
  DatePickerField,
  TimeInput,
} from '@/components/library/date-picker';

function DatePickerTimeDemo() {
  const [summary, setSummary] = useState('');

  return (
    <form
      className="space-y-3"
      onReset={() => setSummary('')}
      onSubmit={(event) => {
        event.preventDefault();
        const values = new FormData(event.currentTarget);
        setSummary(`Scheduled for ${values.get('date')} at ${values.get('time')}.`);
      }}
    >
      <DatePicker name="date" defaultValue="2026-11-16" required>
        <DatePickerField
          startLabel="Meeting date"
          triggerLabel="Open meeting calendar"
          timeInput={
            <TimeInput
              aria-label="Meeting time"
              name="time"
              defaultValue="09:30"
              hourCycle={12}
              required
            />
          }
        />
        <DatePickerContent />
      </DatePicker>
      <div className="flex gap-2">
        <Button type="submit" size="sm">
          Schedule
        </Button>
        <Button type="reset" size="sm" variant="outline">
          Reset
        </Button>
      </div>
      <p role="status" className="min-h-5 text-sm text-muted-foreground">
        {summary}
      </p>
    </form>
  );
}

export { DatePickerTimeDemo };

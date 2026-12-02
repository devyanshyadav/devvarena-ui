'use client';

import { Calendar } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/library/button';
import {
  DatePicker,
  DatePickerContent,
  DatePickerInput,
  DatePickerTrigger,
} from '@/components/library/date-picker';
import { InputGroup, InputGroupItem } from '@/components/library/input-group';
import { TimeInput } from '@/components/library/time-input';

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
        <InputGroup className="w-fit max-w-full">
          <InputGroupItem>
            <DatePickerInput aria-label="Meeting date" className="rounded-e-none border-e-0" />
          </InputGroupItem>
          <InputGroupItem>
            <TimeInput
              aria-label="Meeting time"
              name="time"
              defaultValue="09:30"
              hourCycle={12}
              required
              className="flex h-10 items-center border border-e-0 border-input bg-card px-3 text-sm"
            />
          </InputGroupItem>
          <InputGroupItem>
            <DatePickerTrigger aria-label="Open meeting calendar" variant="secondary">
              <Calendar aria-hidden="true" />
            </DatePickerTrigger>
          </InputGroupItem>
        </InputGroup>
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

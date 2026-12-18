'use client';

import { Calendar } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/library/button';
import { DateInput } from '@/components/library/date-input';
import { DatePicker, DatePickerContent, DatePickerTrigger } from '@/components/library/date-picker';
import { InputGroup, InputGroupItem } from '@/components/library/input-group';
import { TimeInput } from '@/components/library/time-input';

const initialDate = '2026-11-16';

function DatePickerTimeDemo() {
  const [date, setDate] = useState<string | null>(initialDate);
  const [summary, setSummary] = useState('');

  return (
    <form
      className="space-y-3"
      onReset={() => {
        setDate(initialDate);
        setSummary('');
      }}
      onSubmit={(event) => {
        event.preventDefault();
        const values = new FormData(event.currentTarget);
        setSummary(`Scheduled for ${values.get('date')} at ${values.get('time')}.`);
      }}
    >
      <DatePicker
        value={date}
        onValueChange={(next, details) =>
          setDate(details.reason === 'reset' ? initialDate : typeof next === 'string' ? next : null)
        }
      >
        <InputGroup aria-label="Meeting date and time" className="w-fit max-w-full">
          <InputGroupItem>
            <DateInput
              aria-label="Meeting date"
              name="date"
              value={date}
              onValueChange={(next, details) =>
                setDate(details.reason === 'reset' ? initialDate : next)
              }
              required
            />
          </InputGroupItem>
          <InputGroupItem>
            <TimeInput
              aria-label="Meeting time"
              name="time"
              defaultValue="09:30"
              hourCycle={12}
              required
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

'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import {
  createDatePickerController,
  DatePicker,
  DatePickerContent,
  DatePickerField,
  type DatePickerValue,
} from '@/components/library/date-picker';

const defaultDate = '2026-11-16';

function DatePickerFormDemo() {
  const [value, setValue] = useState<DatePickerValue>(defaultDate);
  const [controller] = useState(() => createDatePickerController());
  const [submitted, setSubmitted] = useState('');

  return (
    <form
      className="w-full max-w-sm space-y-3"
      onReset={() => setSubmitted('')}
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(String(new FormData(event.currentTarget).get('delivery')));
      }}
    >
      <DatePicker
        name="delivery"
        required
        value={value}
        onValueChange={(next, details) => setValue(details.reason === 'reset' ? defaultDate : next)}
        controller={controller}
        closeOnSelect={false}
        presentation="sheet"
        className="flex gap-2"
      >
        <DatePickerField startLabel="Delivery date" />
        <DatePickerContent aria-label="Choose delivery date" />
      </DatePicker>
      <div className="flex flex-wrap gap-2">
        <Button type="submit" size="sm">
          Save date
        </Button>
        <Button type="reset" size="sm" variant="outline">
          Reset
        </Button>
        <Button size="sm" variant="ghost" onClick={() => controller.setValue('2026-11-20')}>
          Use Nov 20
        </Button>
      </div>
      <p role="status" className="min-h-5 text-sm text-muted-foreground">
        {submitted && `Submitted: ${submitted}`}
      </p>
    </form>
  );
}

export { DatePickerFormDemo };

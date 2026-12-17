'use client';

import { useState } from 'react';
import { Calendar, type CalendarValue } from '@/components/library/calendar';

export function CalendarStatesDemo() {
  const [dates, setDates] = useState<CalendarValue>(['2026-10-14', '2026-10-20']);

  return (
    <div className="flex flex-col items-center gap-3">
      <Calendar
        mode="multiple"
        value={dates}
        onValueChange={setDates}
        min="2026-10-05"
        max="2026-10-28"
        unavailable={{ weekday: [0, 6] }}
      />
      <p className="text-xs text-muted-foreground">
        Weekends unavailable · Selected:{' '}
        <span className="font-medium text-foreground">
          {Array.isArray(dates) ? dates.length : 0} day(s)
        </span>
      </p>
    </div>
  );
}

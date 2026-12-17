'use client';

import { useState } from 'react';
import { Calendar, type CalendarValue } from '@/components/library/calendar';

export function CalendarDemo() {
  const [value, setValue] = useState<CalendarValue>('2026-10-16');

  return (
    <div className="flex flex-col items-center gap-3">
      <Calendar value={value} onValueChange={setValue} />
      <p className="text-xs text-muted-foreground">
        Selected date:{' '}
        <span className="font-medium text-foreground">
          {typeof value === 'string' ? value : 'None'}
        </span>
      </p>
    </div>
  );
}

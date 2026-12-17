'use client';

import { useState } from 'react';
import { Calendar, type CalendarSize } from '@/components/library/calendar';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';

export function CalendarSizesDemo() {
  const [size, setSize] = useState<CalendarSize>('md');

  return (
    <ExampleSizeLayout label="Calendar size" size={size} onSizeChange={setSize}>
      <Calendar size={size} defaultValue="2026-10-16" />
    </ExampleSizeLayout>
  );
}

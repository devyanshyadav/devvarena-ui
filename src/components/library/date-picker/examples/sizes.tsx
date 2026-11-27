'use client';

import { useState } from 'react';
import { DatePicker, DatePickerContent, DatePickerField } from '@/components/library/date-picker';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/surface-inset';

function DatePickerSizesDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');

  return (
    <ExampleSizeLayout label="Date picker size" size={size} onSizeChange={setSize}>
      <DatePicker size={size}>
        <DatePickerField startLabel="Delivery date" triggerLabel="Choose delivery date" />
        <DatePickerContent />
      </DatePicker>
    </ExampleSizeLayout>
  );
}

export { DatePickerSizesDemo };

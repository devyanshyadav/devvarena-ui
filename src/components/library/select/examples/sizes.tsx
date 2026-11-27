'use client';

import { useState } from 'react';
import {
  Select,
  SelectContent,
  SelectField,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/library/select';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';

import type { StandardControlSize } from '@/lib/surface-inset';

const plans = [
  { value: 'starter', label: 'Starter' },
  { value: 'team', label: 'Team' },
  { value: 'business', label: 'Business' },
];

function SelectSizesDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');
  return (
    <ExampleSizeLayout label="Select size" size={size} onSizeChange={setSize}>
      <SelectField>
        <Select items={plans} defaultValue="team" size={size}>
          <SelectLabel>Workspace plan</SelectLabel>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false} align="start">
            {plans.map((plan) => (
              <SelectItem key={plan.value} value={plan.value}>
                <SelectItemText>{plan.label}</SelectItemText>
                <SelectItemIndicator />
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </SelectField>
    </ExampleSizeLayout>
  );
}

export { SelectSizesDemo };

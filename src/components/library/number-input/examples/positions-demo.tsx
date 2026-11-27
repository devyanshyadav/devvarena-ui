'use client';

import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from '@/components/library/number-input';

const positions = [
  { value: 'split', label: 'Default' },
  { value: 'end', label: 'Buttons on right' },
  { value: 'bottom', label: 'Buttons at bottom' },
] as const;

function NumberInputPositionsDemo() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-[repeat(auto-fit,minmax(9rem,1fr))] items-start gap-4">
      {positions.map(({ value, label }) => (
        <div key={value} className="grid gap-2">
          <span className="text-sm font-medium">{label}</span>
          <NumberInput defaultValue={4} min={0} max={12}>
            <NumberInputGroup buttonPosition={value}>
              <NumberInputDecrement />
              <NumberInputControl aria-label={`${label} quantity`} />
              <NumberInputIncrement />
            </NumberInputGroup>
          </NumberInput>
        </div>
      ))}
    </div>
  );
}

export { NumberInputPositionsDemo };

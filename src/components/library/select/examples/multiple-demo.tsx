'use client';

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

const channels = [
  { value: 'email', label: 'Email' },
  { value: 'in-app', label: 'In-app' },
  { value: 'push', label: 'Push' },
  { value: 'sms', label: 'SMS' },
];

function SelectMultipleDemo() {
  return (
    <SelectField>
      <Select multiple items={channels} defaultValue={['email', 'in-app']}>
        <SelectLabel>Notification channels</SelectLabel>
        <SelectTrigger>
          <SelectValue placeholder="Choose channels" maxLabels={2} />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false}>
          {channels.map(({ value, label }) => (
            <SelectItem key={value} value={value}>
              <SelectItemText>{label}</SelectItemText>
              <SelectItemIndicator />
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </SelectField>
  );
}

export { SelectMultipleDemo };

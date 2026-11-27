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

const environments = [
  { value: 'production', label: 'Production' },
  { value: 'staging', label: 'Staging' },
  { value: 'preview', label: 'Preview' },
];

function SelectCustomRenderDemo() {
  return (
    <SelectField>
      <Select items={environments} defaultValue="production">
        <SelectLabel>Deploy target</SelectLabel>
        <SelectTrigger variant="outline">
          <SelectValue />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false} render={<section />}>
          {environments.map((env) => (
            <SelectItem key={env.value} value={env.value}>
              <SelectItemText>{env.label}</SelectItemText>
              <SelectItemIndicator />
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </SelectField>
  );
}

export { SelectCustomRenderDemo };

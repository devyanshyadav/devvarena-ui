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
import { StarIcon } from '@/components/library/soft-icons';

const views = [
  { value: 'list', label: 'List' },
  { value: 'board', label: 'Board' },
  { value: 'timeline', label: 'Timeline' },
];

function SelectCustomIndicatorDemo() {
  return (
    <SelectField>
      <Select items={views} defaultValue="board">
        <SelectLabel>Project view</SelectLabel>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false}>
          {views.map(({ value, label }) => (
            <SelectItem key={value} value={value}>
              <SelectItemText>{label}</SelectItemText>
              <SelectItemIndicator>
                <StarIcon className="size-4 fill-current" />
              </SelectItemIndicator>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </SelectField>
  );
}

export { SelectCustomIndicatorDemo };

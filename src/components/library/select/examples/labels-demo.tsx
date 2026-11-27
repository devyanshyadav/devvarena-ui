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

const tools = [
  { value: 'canvas', label: 'Canvas' },
  { value: 'pixel', label: 'Pixel Studio' },
  { value: 'vector', label: 'Vector Lab' },
  { value: 'layout', label: 'Layout' },
];

function SelectGroupLabelsDemo() {
  const treatments = [
    { label: 'above', popup: 'floating' },
    { label: 'floating', popup: 'floating' },
    { label: 'inset', popup: 'floating' },
    { label: 'above', popup: 'joined' },
  ] as const;
  return (
    <div className="grid w-full max-w-2xl items-end gap-x-8 gap-y-10 md:grid-cols-2">
      {treatments.map((treatment) => (
        <SelectField key={`${treatment.label}-${treatment.popup}`}>
          <Select items={tools} defaultValue="pixel" popupStyle={treatment.popup}>
            <SelectLabel placement={treatment.label}>Tools</SelectLabel>
            <SelectTrigger inset={treatment.label === 'inset'}>
              <SelectValue placeholder="Choose a tool" />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false} align="start">
              {tools.map((tool) => (
                <SelectItem key={tool.value} value={tool.value}>
                  <SelectItemText>{tool.label}</SelectItemText>
                  <SelectItemIndicator />
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </SelectField>
      ))}
    </div>
  );
}

export { SelectGroupLabelsDemo };

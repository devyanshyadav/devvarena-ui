'use client';

import { useId } from 'react';

import {
  Select,
  SelectContent,
  SelectDescription,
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

function SelectStatesDemo() {
  const errorId = useId();
  return (
    <div className="w-full max-w-sm space-y-7">
      <SelectField>
        <Select items={tools} defaultValue="canvas" disabled>
          <SelectLabel>Unavailable</SelectLabel>
          <SelectTrigger>
            <SelectValue />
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
      <SelectField>
        <Select items={tools} defaultValue="pixel" readOnly>
          <SelectLabel>Read only</SelectLabel>
          <SelectTrigger>
            <SelectValue />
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
      <SelectField>
        <Select items={tools} required>
          <SelectLabel>Required tool</SelectLabel>
          <SelectTrigger aria-invalid="true" aria-describedby={errorId}>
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
          <SelectDescription id={errorId} invalid>
            Choose a tool before continuing.
          </SelectDescription>
        </Select>
      </SelectField>
      <SelectField>
        <Select items={tools} defaultValue="vector" size="sm">
          <SelectLabel>Small</SelectLabel>
          <SelectTrigger>
            <SelectValue />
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
    </div>
  );
}

export { SelectStatesDemo };

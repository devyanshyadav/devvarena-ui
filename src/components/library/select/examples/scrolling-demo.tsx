'use client';

import { useId } from 'react';

import {
  Select,
  SelectContent,
  SelectDescription,
  SelectField,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/components/library/select';

function SelectScrollingDemo() {
  const hintId = useId();
  const zones = [
    { value: 'Pacific/Auckland', label: 'Auckland (Pacific/Auckland)' },
    { value: 'Australia/Sydney', label: 'Sydney (Australia/Sydney)' },
    { value: 'Asia/Tokyo', label: 'Tokyo (Asia/Tokyo)' },
    { value: 'Asia/Singapore', label: 'Singapore (Asia/Singapore)' },
    { value: 'Asia/Kolkata', label: 'Kolkata (Asia/Kolkata)' },
    { value: 'Asia/Dubai', label: 'Dubai (Asia/Dubai)' },
    { value: 'Europe/Berlin', label: 'Berlin (Europe/Berlin)' },
    { value: 'Europe/London', label: 'London (Europe/London)' },
    { value: 'America/New_York', label: 'New York (America/New_York)' },
    { value: 'America/Chicago', label: 'Chicago (America/Chicago)' },
    { value: 'America/Los_Angeles', label: 'Los Angeles (America/Los_Angeles)' },
  ];
  return (
    <SelectField>
      <Select items={zones} defaultValue="Asia/Kolkata" popupStyle="joined">
        <SelectLabel placement="floating">Time zone</SelectLabel>
        <SelectTrigger aria-describedby={hintId}>
          <SelectValue placeholder="Choose a time zone" />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false} align="start">
          <SelectGroup>
            <SelectGroupLabel>Asia & Pacific</SelectGroupLabel>
            {zones.slice(0, 6).map((zone) => (
              <SelectItem key={zone.value} value={zone.value}>
                <SelectItemText>{zone.label}</SelectItemText>
                <SelectItemIndicator />
              </SelectItem>
            ))}
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectGroupLabel>Europe & Americas</SelectGroupLabel>
            {zones.slice(6).map((zone) => (
              <SelectItem key={zone.value} value={zone.value}>
                <SelectItemText>{zone.label}</SelectItemText>
                <SelectItemIndicator />
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
        <SelectDescription id={hintId}>
          Type a city name while the menu is focused to jump to it.
        </SelectDescription>
      </Select>
    </SelectField>
  );
}

export { SelectScrollingDemo };

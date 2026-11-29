'use client';

import { useId } from 'react';

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteList,
  AutocompleteStatus,
} from '@/components/library/autocomplete';
import { Label } from '@/components/library/label';

const rooms = [
  { value: 'Studio', label: 'Studio' },
  { value: 'Meeting room', label: 'Meeting room', disabled: true },
];

function AutocompleteStatesDemo() {
  const labelId = useId();
  return (
    <div className="grid w-full max-w-md gap-4">
      <Autocomplete disabled defaultValue="Studio">
        <div className="grid w-full gap-2">
          <Label htmlFor={`${labelId}-1`}>Assigned room</Label>
          <AutocompleteInput id={`${labelId}-1`} />
        </div>
      </Autocomplete>
      <Autocomplete items={rooms} openOnFocus autoHighlight>
        <div className="grid w-full gap-2">
          <Label htmlFor={`${labelId}-2`}>Available rooms</Label>
          <AutocompleteInput id={`${labelId}-2`} placeholder="Search rooms…" />
        </div>
        <AutocompleteContent>
          <AutocompleteStatus />
          <AutocompleteEmpty>No matching rooms.</AutocompleteEmpty>
          <AutocompleteList />
        </AutocompleteContent>
      </Autocomplete>
    </div>
  );
}

export { AutocompleteStatesDemo };

'use client';

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteLabel,
  AutocompleteList,
  AutocompleteStatus,
} from '@/components/library/autocomplete';

const rooms = [
  { value: 'Studio', label: 'Studio' },
  { value: 'Meeting room', label: 'Meeting room', disabled: true },
];

function AutocompleteStatesDemo() {
  return (
    <div className="grid w-full max-w-md gap-4">
      <Autocomplete disabled defaultValue="Studio">
        <AutocompleteLabel>Assigned room</AutocompleteLabel>
        <AutocompleteInput />
      </Autocomplete>
      <Autocomplete items={rooms} openOnFocus autoHighlight>
        <AutocompleteLabel>Available rooms</AutocompleteLabel>
        <AutocompleteInput placeholder="Search rooms…" />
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

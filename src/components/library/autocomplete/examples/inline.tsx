'use client';

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteInputGroup,
  AutocompleteLabel,
  AutocompleteList,
} from '@/components/library/autocomplete';

const cities = [
  'Amsterdam',
  'Athens',
  'Berlin',
  'Copenhagen',
  'Lisbon',
  'London',
  'Madrid',
  'Paris',
  'Rome',
];

function AutocompleteInlineDemo() {
  return (
    <div className="w-full max-w-sm">
      <Autocomplete items={cities} filter="startsWith" autoHighlight inlineComplete>
        <AutocompleteInputGroup>
          <AutocompleteLabel labelVariant="wave">Destination</AutocompleteLabel>
          <AutocompleteInput placeholder="Try Lon…" />
        </AutocompleteInputGroup>
        <AutocompleteContent>
          <AutocompleteList />
        </AutocompleteContent>
      </Autocomplete>
    </div>
  );
}

export { AutocompleteInlineDemo };

'use client';

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteLabel,
  AutocompleteList,
} from '@/components/library/autocomplete';

const fruits = [
  'Apple',
  'Apricot',
  'Banana',
  'Blueberry',
  'Cherry',
  'Grape',
  'Lemon',
  'Mango',
  'Orange',
  'Peach',
  'Pear',
  'Pineapple',
  'Strawberry',
];

function AutocompleteDemo() {
  return (
    <div className="w-full max-w-sm">
      <Autocomplete items={fruits}>
        <AutocompleteLabel>Favorite fruit</AutocompleteLabel>
        <AutocompleteInput placeholder="Try Mango…" />
        <AutocompleteContent>
          <AutocompleteEmpty>No matches. You can still keep what you typed.</AutocompleteEmpty>
          <AutocompleteList />
        </AutocompleteContent>
      </Autocomplete>
    </div>
  );
}

export { AutocompleteDemo };

'use client';

import { useId } from 'react';

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteItemText,
  AutocompleteList,
} from '@/components/library/autocomplete';
import { Label } from '@/components/library/label';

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
  const labelId = useId();
  return (
    <div className="w-full max-w-sm">
      <Autocomplete>
        <div className="grid w-full min-w-0 gap-2">
          <Label variant="wave" htmlFor={labelId}>
            Favorite fruit
          </Label>
          <AutocompleteInput id={labelId} placeholder="Try Mango…" />
        </div>
        <AutocompleteContent>
          <AutocompleteEmpty>No matches. You can still keep what you typed.</AutocompleteEmpty>
          <AutocompleteList>
            {fruits.map((fruit) => (
              <AutocompleteItem key={fruit} value={fruit}>
                <AutocompleteItemText />
              </AutocompleteItem>
            ))}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
    </div>
  );
}

export { AutocompleteDemo };

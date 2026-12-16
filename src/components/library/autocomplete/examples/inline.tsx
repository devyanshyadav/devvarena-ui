'use client';

import { useId } from 'react';

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteInputGroup,
  AutocompleteItem,
  AutocompleteItemText,
  AutocompleteList,
} from '@/components/library/autocomplete';
import { Label } from '@/components/library/label';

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
  const labelId = useId();
  return (
    <div className="w-full max-w-sm">
      <Autocomplete filter="startsWith" autoHighlight inlineComplete>
        <div className="relative grid w-full min-w-0 gap-2">
          <Label htmlFor={labelId} variant="wave">
            Destination
          </Label>
          <AutocompleteInputGroup>
            <AutocompleteInput id={labelId} placeholder="Try Lon…" />
          </AutocompleteInputGroup>
        </div>
        <AutocompleteContent>
          <AutocompleteList>
            {cities.map((city) => (
              <AutocompleteItem key={city} value={city}>
                <AutocompleteItemText />
              </AutocompleteItem>
            ))}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
    </div>
  );
}

export { AutocompleteInlineDemo };

'use client';

import { useId } from 'react';

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteItemText,
  AutocompleteList,
} from '@/components/library/autocomplete';
import { Label } from '@/components/library/label';

const variants = ['filled', 'outline', 'ghost', 'underline'] as const;
const destinations = ['Amsterdam', 'Berlin', 'Lisbon', 'Paris'];

function AutocompleteVariantsDemo() {
  const labelId = useId();
  return (
    <div className="grid w-full max-w-md gap-4">
      {variants.map((variant) => (
        <Autocomplete key={variant} openOnFocus>
          <div className="grid w-full gap-2">
            <Label htmlFor={`${labelId}-1${variant}`}>Destination ({variant})</Label>
            <AutocompleteInput
              id={`${labelId}-1${variant}`}
              variant={variant}
              placeholder="Search cities…"
            />
          </div>
          <AutocompleteContent>
            <AutocompleteList>
              {destinations.map((city) => (
                <AutocompleteItem key={city} value={city}>
                  <AutocompleteItemText />
                </AutocompleteItem>
              ))}
            </AutocompleteList>
          </AutocompleteContent>
        </Autocomplete>
      ))}
    </div>
  );
}

export { AutocompleteVariantsDemo };

'use client';

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteLabel,
} from '@/components/library/autocomplete';

const variants = ['filled', 'outline', 'ghost', 'underline'] as const;
const destinations = ['Amsterdam', 'Berlin', 'Lisbon', 'Paris'];

function AutocompleteVariantsDemo() {
  return (
    <div className="grid w-full max-w-md gap-4">
      {variants.map((variant) => (
        <Autocomplete key={variant} items={destinations} openOnFocus>
          <AutocompleteLabel>Destination ({variant})</AutocompleteLabel>
          <AutocompleteInput variant={variant} placeholder="Search cities…" />
          <AutocompleteContent />
        </Autocomplete>
      ))}
    </div>
  );
}

export { AutocompleteVariantsDemo };

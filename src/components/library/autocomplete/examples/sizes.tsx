'use client';

import { useState } from 'react';
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteLabel,
} from '@/components/library/autocomplete';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';

import type { StandardControlSize } from '@/lib/surface-inset';

const destinations = ['Amsterdam', 'Berlin', 'Lisbon', 'Paris'];

function AutocompleteSizesDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');

  return (
    <ExampleSizeLayout label="Autocomplete size" size={size} onSizeChange={setSize}>
      <div className="w-full max-w-md space-y-4">
        <Autocomplete items={destinations} openOnFocus>
          <AutocompleteLabel>Destination</AutocompleteLabel>
          <AutocompleteInput size={size} placeholder="Search cities…" />
          <AutocompleteContent />
        </Autocomplete>
      </div>
    </ExampleSizeLayout>
  );
}

export { AutocompleteSizesDemo };

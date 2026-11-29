'use client';

import { useId, useState } from 'react';
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
} from '@/components/library/autocomplete';
import { Label } from '@/components/library/label';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';

import type { StandardControlSize } from '@/lib/devvarena-ui';

const destinations = ['Amsterdam', 'Berlin', 'Lisbon', 'Paris'];

function AutocompleteSizesDemo() {
  const labelId = useId();
  const [size, setSize] = useState<StandardControlSize>('md');

  return (
    <ExampleSizeLayout label="Autocomplete size" size={size} onSizeChange={setSize}>
      <div className="w-full max-w-md space-y-4">
        <Autocomplete items={destinations} openOnFocus>
          <div className="grid w-full gap-2">
            <Label htmlFor={`${labelId}-1`}>Destination</Label>
            <AutocompleteInput id={`${labelId}-1`} size={size} placeholder="Search cities…" />
          </div>
          <AutocompleteContent />
        </Autocomplete>
      </div>
    </ExampleSizeLayout>
  );
}

export { AutocompleteSizesDemo };

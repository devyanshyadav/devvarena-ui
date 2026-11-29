'use client';

import { useId, useState } from 'react';
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteList,
  AutocompleteStatus,
} from '@/components/library/autocomplete';
import { Button } from '@/components/library/button';
import { Label } from '@/components/library/label';

const topics = [
  'Accessibility',
  'Components',
  'Getting started',
  'Installation',
  'Themes',
  'Typography',
];

function AutocompleteSearchDemo() {
  const labelId = useId();
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState('');

  return (
    <form
      className="w-full max-w-sm"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(String(new FormData(event.currentTarget).get('query') ?? '').trim());
      }}
    >
      <Autocomplete
        name="query"
        value={query}
        onValueChange={setQuery}
        items={topics}
        emptyItems={[{ type: 'group', label: 'Recent searches', items: ['Components', 'Themes'] }]}
        openOnFocus
        submitOnSelect
        required
      >
        <div className="grid w-full gap-2">
          <Label htmlFor={`${labelId}-1`}>Search the docs</Label>
          <div className="flex items-center gap-2">
            <AutocompleteInput id={`${labelId}-1`} placeholder="Search…" />
            <Button type="submit">Search</Button>
          </div>
        </div>
        <AutocompleteContent>
          <AutocompleteStatus>
            {({ count }) => (count ? `${count} suggestions` : '')}
          </AutocompleteStatus>
          <AutocompleteEmpty>No suggestions for this search.</AutocompleteEmpty>
          <AutocompleteList />
        </AutocompleteContent>
      </Autocomplete>
      <p role="status" className="mt-2 text-sm text-muted-foreground">
        {submitted && `Searched for “${submitted}”.`}
      </p>
    </form>
  );
}

export { AutocompleteSearchDemo };

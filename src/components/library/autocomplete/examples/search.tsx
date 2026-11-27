'use client';

import { useState } from 'react';
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteLabel,
  AutocompleteList,
  AutocompleteStatus,
} from '@/components/library/autocomplete';
import { Button } from '@/components/library/button';

const topics = [
  'Accessibility',
  'Components',
  'Getting started',
  'Installation',
  'Themes',
  'Typography',
];

function AutocompleteSearchDemo() {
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
        <AutocompleteLabel>Search the docs</AutocompleteLabel>
        <div className="flex items-center gap-2">
          <AutocompleteInput placeholder="Search…" />
          <Button type="submit">Search</Button>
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

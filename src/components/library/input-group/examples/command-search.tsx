'use client';

import { useState } from 'react';
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteList,
} from '@/components/library/autocomplete';
import { Button } from '@/components/library/button';
import { InputGroup, InputGroupItem } from '@/components/library/input-group';
import { Select, SelectContent, SelectTrigger, SelectValue } from '@/components/library/select';

const scopes = ['All', 'Components', 'Hooks', 'Guides'];
const suggestions = [
  'Autocomplete',
  'Date Picker',
  'Input Group',
  'Pagination',
  'Time Input',
  'Tree',
];

export function InputGroupCommandSearchDemo() {
  const [scope, setScope] = useState('All');
  const [result, setResult] = useState('');

  return (
    <form
      className="w-full max-w-md"
      onSubmit={(event) => {
        event.preventDefault();
        const query = String(new FormData(event.currentTarget).get('query') ?? '').trim();
        if (query) setResult(`Searching ${scope.toLowerCase()} for “${query}”`);
      }}
    >
      <InputGroup aria-label="Scoped documentation search">
        <InputGroupItem>
          <Select
            items={scopes}
            value={scope}
            onValueChange={(value) => {
              if (value) setScope(value);
            }}
          >
            <SelectTrigger aria-label="Search scope" className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent />
          </Select>
        </InputGroupItem>
        <InputGroupItem grow>
          <Autocomplete name="query" items={suggestions} submitOnSelect>
            <AutocompleteInput aria-label="Search query" placeholder="Search docs…" />
            <AutocompleteContent>
              <AutocompleteList />
            </AutocompleteContent>
          </Autocomplete>
        </InputGroupItem>
        <InputGroupItem>
          <Button type="submit" variant="secondary">
            Search
          </Button>
        </InputGroupItem>
      </InputGroup>
      {result && (
        <p role="status" className="mt-2 text-sm text-muted-foreground">
          {result}
        </p>
      )}
    </form>
  );
}

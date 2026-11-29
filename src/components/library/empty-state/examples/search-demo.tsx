'use client';

import { useId, useRef, useState } from 'react';
import { Button } from '@/components/library/button';
import { DvScanSearch } from '@/components/library/dv-icons';
import { DvMagnifier } from '@/components/library/dv-illustrations';
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateContent,
  EmptyStateDescription,
  EmptyStateHeader,
  EmptyStateMedia,
  EmptyStateTitle,
} from '@/components/library/empty-state';
import { Input } from '@/components/library/input';
import { Label } from '@/components/library/label';

const files = ['Design guidelines', 'Project brief', 'Release notes'];

export function EmptyStateSearchDemo() {
  const fieldId = useId();
  const search = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('Budget');
  const matches = files.filter((file) => file.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <div className="w-full max-w-xl space-y-6">
      <div className="relative grid w-full min-w-0 gap-2">
        <Label htmlFor={`${fieldId}-1`}>{'Search files'}</Label>
        <Input
          id={`${fieldId}-1`}
          ref={search}
          type="search"
          icon={<DvScanSearch aria-hidden="true" />}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>
      <p role="status" className="sr-only">
        {matches.length} files found.
      </p>
      <EmptyState hidden={matches.length > 0}>
        <EmptyStateHeader>
          <EmptyStateMedia>
            <DvMagnifier />
          </EmptyStateMedia>
          <EmptyStateTitle>No files match your search</EmptyStateTitle>
          <EmptyStateDescription>
            Try another keyword, or clear your search to see all files.
          </EmptyStateDescription>
        </EmptyStateHeader>
        <EmptyStateContent>
          <EmptyStateActions>
            <Button
              variant="outline"
              onClick={() => {
                setQuery('');
                search.current?.focus();
              }}
            >
              Clear search
            </Button>
          </EmptyStateActions>
          <p className="m-0 text-xs text-muted-foreground">Or try one of these:</p>
          <EmptyStateActions>
            {['Design', 'Project', 'Release'].map((term) => (
              <Button
                key={term}
                variant="ghost"
                size="sm"
                onClick={() => {
                  setQuery(term);
                  search.current?.focus();
                }}
              >
                {term}
              </Button>
            ))}
          </EmptyStateActions>
        </EmptyStateContent>
      </EmptyState>
      {matches.length > 0 && (
        <ul className="m-0 list-none space-y-2 p-0">
          {matches.map((file) => (
            <li
              key={file}
              className="rounded-lg border border-border bg-card px-4 py-3 text-sm text-card-foreground"
            >
              {file}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

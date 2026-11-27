'use client';

import { useRef, useState } from 'react';
import { Button } from '@/components/library/button';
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
import { ScanSearchIcon } from '@/components/library/soft-icons';
import { NoResultsIllustration } from '@/components/library/soft-illustrations';

const files = ['Design guidelines', 'Project brief', 'Release notes'];

export function EmptyStateSearchDemo() {
  const search = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('Budget');
  const matches = files.filter((file) => file.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <div className="w-full max-w-xl space-y-6">
      <Input
        ref={search}
        type="search"
        label="Search files"
        icon={<ScanSearchIcon aria-hidden="true" />}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <p role="status" className="sr-only">
        {matches.length} files found.
      </p>
      <EmptyState hidden={matches.length > 0}>
        <EmptyStateHeader>
          <EmptyStateMedia>
            <NoResultsIllustration />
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

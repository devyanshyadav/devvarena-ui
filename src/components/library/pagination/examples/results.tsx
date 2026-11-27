'use client';

import { useState } from 'react';
import { Pagination, PaginationList } from '@/components/library/pagination';

const results = [
  'Design brief',
  'Wireframes',
  'Component audit',
  'Prototype',
  'Usability notes',
  'Release checklist',
  'Handoff notes',
];
const pageSize = 3;

export function PaginationResultsDemo() {
  const [page, setPage] = useState(1);
  const start = (page - 1) * pageSize;
  const visible = results.slice(start, start + pageSize);
  return (
    <div className="grid w-full max-w-xs gap-3">
      <p role="status" className="text-xs text-muted-foreground">
        {start + 1}–{start + visible.length} of {results.length} documents
      </p>
      <ul className="grid gap-2 text-sm">
        {visible.map((result) => (
          <li key={result}>{result}</li>
        ))}
      </ul>
      <Pagination
        aria-label="Document results"
        page={page}
        onPageChange={setPage}
        total={results.length}
        pageSize={pageSize}
        size="sm"
      >
        <PaginationList />
      </Pagination>
    </div>
  );
}

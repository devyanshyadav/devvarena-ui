'use client';

import { useState } from 'react';
import {
  Pagination,
  PaginationItem,
  PaginationLink,
  PaginationList,
} from '@/components/library/pagination';

export function PaginationLinksDemo() {
  const [page, setPage] = useState(1);
  return (
    <Pagination
      aria-label="Preview pages"
      page={page}
      onPageChange={setPage}
      pageCount={3}
      getHref={(next) => `#pagination-preview-page-${next}`}
    >
      <PaginationList>
        {({ items }) =>
          items.map(
            (item) =>
              typeof item === 'number' && (
                <PaginationItem key={item} id={`pagination-preview-page-${item}`}>
                  <PaginationLink page={item} />
                </PaginationItem>
              ),
          )
        }
      </PaginationList>
    </Pagination>
  );
}

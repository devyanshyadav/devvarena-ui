'use client';

import {
  Pagination,
  PaginationFirst,
  PaginationItem,
  PaginationLast,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
} from '@/components/library/pagination';
import { ValueTransition } from '@/hooks/use-value-transition';

export function PaginationStepsDemo() {
  return (
    <Pagination aria-label="Report pages" pageCount={24} defaultPage={8}>
      <PaginationList>
        {({ page, pageCount }) => (
          <>
            <PaginationItem>
              <PaginationFirst />
            </PaginationItem>
            <PaginationItem>
              <PaginationPrevious />
            </PaginationItem>
            <PaginationItem className="px-2 tabular-nums">
              Page <ValueTransition value={page} /> of {pageCount}
            </PaginationItem>
            <PaginationItem>
              <PaginationNext />
            </PaginationItem>
            <PaginationItem>
              <PaginationLast />
            </PaginationItem>
          </>
        )}
      </PaginationList>
    </Pagination>
  );
}

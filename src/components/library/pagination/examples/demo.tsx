'use client';

import { Pagination, PaginationList } from '@/components/library/pagination';

export function PaginationDemo() {
  return (
    <Pagination aria-label="Project pages" pageCount={12} defaultPage={5}>
      <PaginationList />
    </Pagination>
  );
}

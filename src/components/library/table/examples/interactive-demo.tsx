'use client';

import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Badge } from '@/components/library/badge';
import { Button } from '@/components/library/button';
import { Checkbox } from '@/components/library/checkbox';
import { Pagination, PaginationList } from '@/components/library/pagination';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/library/table';

type Member = {
  id: string;
  name: string;
  email: string;
  role: 'Owner' | 'Admin' | 'Member';
  status: 'Active' | 'Invited';
};

const members: Member[] = [
  { id: '1', name: 'Ada Lovelace', email: 'ada@devvarena.com', role: 'Owner', status: 'Active' },
  { id: '2', name: 'Alan Turing', email: 'alan@devvarena.com', role: 'Admin', status: 'Active' },
  { id: '3', name: 'Grace Hopper', email: 'grace@devvarena.com', role: 'Admin', status: 'Active' },
  {
    id: '4',
    name: 'Linus Torvalds',
    email: 'linus@devvarena.com',
    role: 'Member',
    status: 'Invited',
  },
  {
    id: '5',
    name: 'Margaret Hamilton',
    email: 'margaret@devvarena.com',
    role: 'Owner',
    status: 'Active',
  },
  {
    id: '6',
    name: 'Ken Thompson',
    email: 'ken@devvarena.com',
    role: 'Member',
    status: 'Active',
  },
  {
    id: '7',
    name: 'Barbara Liskov',
    email: 'barbara@devvarena.com',
    role: 'Admin',
    status: 'Invited',
  },
  {
    id: '8',
    name: 'Tim Berners-Lee',
    email: 'tim@devvarena.com',
    role: 'Member',
    status: 'Active',
  },
  {
    id: '9',
    name: 'Dennis Ritchie',
    email: 'dennis@devvarena.com',
    role: 'Member',
    status: 'Active',
  },
  {
    id: '10',
    name: 'Donald Knuth',
    email: 'donald@devvarena.com',
    role: 'Admin',
    status: 'Active',
  },
  {
    id: '11',
    name: 'Frances Allen',
    email: 'frances@devvarena.com',
    role: 'Member',
    status: 'Invited',
  },
  { id: '12', name: 'John Backus', email: 'john@devvarena.com', role: 'Member', status: 'Active' },
  {
    id: '13',
    name: 'Radia Perlman',
    email: 'radia@devvarena.com',
    role: 'Admin',
    status: 'Active',
  },
  {
    id: '14',
    name: 'Edsger Dijkstra',
    email: 'edsger@devvarena.com',
    role: 'Member',
    status: 'Invited',
  },
  {
    id: '15',
    name: 'Leslie Lamport',
    email: 'leslie@devvarena.com',
    role: 'Member',
    status: 'Active',
  },
];
type SortKey = 'name' | 'role' | 'status';
const PAGE_SIZE = 4;

function SortIcon({ active, dir }: { active: boolean; dir: 'asc' | 'desc' }) {
  if (!active) return <ArrowUpDown aria-hidden="true" className="size-3.5 opacity-50" />;
  return dir === 'asc' ? (
    <ArrowUp aria-hidden="true" className="size-3.5" />
  ) : (
    <ArrowDown aria-hidden="true" className="size-3.5" />
  );
}

function TableInteractiveDemo() {
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Set<string>>(() => new Set(['1']));

  const sorted = useMemo(() => {
    return [...members].sort((a, b) => {
      const cmp = a[sortKey].localeCompare(b[sortKey]);
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [sortKey, sortDir]);

  const pageRows = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const allOnPageSelected = pageRows.length > 0 && pageRows.every((r) => selected.has(r.id));
  const someOnPageSelected = pageRows.some((r) => selected.has(r.id)) && !allOnPageSelected;

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
    setPage(1);
  }

  function toggleAllOnPage(checked: boolean) {
    setSelected((prev) => {
      const next = new Set(prev);
      for (const row of pageRows) {
        if (checked) next.add(row.id);
        else next.delete(row.id);
      }
      return next;
    });
  }

  function toggleRow(id: string, checked: boolean) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  return (
    <div className="grid w-full gap-3">
      <Table className="min-w-[34rem]">
        <TableHeader>
          <TableRow>
            <TableHead className="w-10">
              <Checkbox
                size="sm"
                aria-label="Select all rows on page"
                checked={allOnPageSelected ? true : someOnPageSelected ? 'indeterminate' : false}
                onCheckedChange={(checked) => toggleAllOnPage(Boolean(checked))}
              />
            </TableHead>
            <TableHead>
              <Button
                variant="ghost"
                size="xs"
                className="-ms-2 font-medium text-muted-foreground hover:text-foreground"
                onClick={() => toggleSort('name')}
              >
                Member
                <SortIcon active={sortKey === 'name'} dir={sortDir} />
              </Button>
            </TableHead>
            <TableHead>
              <Button
                variant="ghost"
                size="xs"
                className="-ms-2 font-medium text-muted-foreground hover:text-foreground"
                onClick={() => toggleSort('role')}
              >
                Role
                <SortIcon active={sortKey === 'role'} dir={sortDir} />
              </Button>
            </TableHead>
            <TableHead>
              <Button
                variant="ghost"
                size="xs"
                className="-ms-2 font-medium text-muted-foreground hover:text-foreground"
                onClick={() => toggleSort('status')}
              >
                Status
                <SortIcon active={sortKey === 'status'} dir={sortDir} />
              </Button>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {pageRows.map((row) => {
            const isSelected = selected.has(row.id);
            return (
              <TableRow key={`${page}-${row.id}`} data-state={isSelected ? 'selected' : undefined}>
                <TableCell>
                  <Checkbox
                    size="sm"
                    aria-label={`Select ${row.name}`}
                    checked={isSelected}
                    onCheckedChange={(checked) => toggleRow(row.id, Boolean(checked))}
                  />
                </TableCell>
                <TableCell>
                  <div className="grid">
                    <span className="font-medium">{row.name}</span>
                    <span className="text-xs text-muted-foreground">{row.email}</span>
                  </div>
                </TableCell>
                <TableCell>{row.role}</TableCell>
                <TableCell>
                  <Badge size="sm" status={row.status === 'Active' ? 'success' : 'info'}>
                    {row.status}
                  </Badge>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="m-0 text-xs text-muted-foreground">
          {selected.size} of {members.length} row(s) selected.
        </p>
        <Pagination
          size="xs"
          page={page}
          total={sorted.length}
          pageSize={PAGE_SIZE}
          onPageChange={setPage}
        >
          <PaginationList />
        </Pagination>
      </div>
    </div>
  );
}

export { TableInteractiveDemo };

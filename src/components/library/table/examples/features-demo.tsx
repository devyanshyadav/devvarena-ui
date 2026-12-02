'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import {
  Table,
  TableBody,
  TableCell,
  TableEmpty,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/library/table';

const rows = [
  { id: '1', name: 'Design System', owner: 'Ada', status: 'Active' },
  { id: '2', name: 'Billing API', owner: 'Alan', status: 'Paused' },
  { id: '3', name: 'Auth Service', owner: 'Grace', status: 'Active' },
] as const;

function TableFeaturesDemo() {
  const [empty, setEmpty] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <div className="space-y-3 w-full">
      <div className="flex justify-end">
        <Button size="sm" variant="outline" onClick={() => setEmpty((v) => !v)}>
          {empty ? 'Show rows' : 'Show empty state'}
        </Button>
      </div>
      <Table striped bordered className='w-full'>
        <TableHeader>
          <TableRow>
            <TableHead sortDirection="asc">Project</TableHead>
            <TableHead>Owner</TableHead>
            <TableHead className="text-end">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {(empty ? [] : rows).map((row) => (
            <TableRow
              key={row.id}
              interactive
              data-state={selectedId === row.id ? 'selected' : undefined}
              onClick={() => setSelectedId((id) => (id === row.id ? null : row.id))}
            >
              <TableCell className="font-medium">{row.name}</TableCell>
              <TableCell>{row.owner}</TableCell>
              <TableCell className="text-end text-muted-foreground">{row.status}</TableCell>
            </TableRow>
          ))}
          <TableEmpty colSpan={3}>No projects match the current filter.</TableEmpty>
        </TableBody>
      </Table>
    </div>
  );
}

export { TableFeaturesDemo };

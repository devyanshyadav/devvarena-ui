'use client';

import { Badge } from '@/components/library/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/library/table';

const rows = [
  {
    id: 'INV-1042',
    customer: 'Acme Corp',
    plan: 'Enterprise',
    status: 'success',
    amount: '$2,400',
  },
  { id: 'INV-1043', customer: 'Northstar Labs', plan: 'Team', status: 'info', amount: '$480' },
  { id: 'INV-1044', customer: 'Orbit Systems', plan: 'Growth', status: 'warning', amount: '$960' },
  {
    id: 'INV-1045',
    customer: 'Linear Studio',
    plan: 'Enterprise',
    status: 'success',
    amount: '$3,100',
  },
] as const;

function TableResizableDemo() {
  return (
    <Table bordered className="table-fixed">
      <TableHeader>
        <TableRow>
          <TableHead resizable defaultWidth={140} minWidth={100}>
            Invoice
          </TableHead>
          <TableHead resizable defaultWidth={220} minWidth={120}>
            Customer
          </TableHead>
          <TableHead resizable defaultWidth={150} minWidth={100}>
            Plan
          </TableHead>
          <TableHead resizable defaultWidth={140} minWidth={100}>
            Status
          </TableHead>
          <TableHead className="text-end">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.id}>
            <TableCell className="truncate font-mono text-xs">{row.id}</TableCell>
            <TableCell className="truncate font-medium">{row.customer}</TableCell>
            <TableCell className="truncate text-muted-foreground">{row.plan}</TableCell>
            <TableCell>
              <Badge size="xs" status={row.status} />
            </TableCell>
            <TableCell className="text-end font-medium tabular-nums">{row.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export { TableResizableDemo };

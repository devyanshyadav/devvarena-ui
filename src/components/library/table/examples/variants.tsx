'use client';

import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/library/table';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/devvarena-ui';

const rows = [
  { name: 'API Gateway', region: 'us-east-1', latency: '18ms' },
  { name: 'Auth Worker', region: 'eu-west-1', latency: '24ms' },
  { name: 'Billing Cron', region: 'us-west-2', latency: '31ms' },
] as const;

function TableVariantsDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');

  return (
    <ExampleSizeLayout label="Table size" size={size} onSizeChange={setSize}>
      <div className="grid w-full gap-6">
        <div className="grid gap-2">
          <span className="text-xs font-medium text-muted-foreground">Card</span>
          <Table variant="card" size={size}>
            <TableHeader>
              <TableRow>
                <TableHead>Service</TableHead>
                <TableHead>Region</TableHead>
                <TableHead className="text-end">Latency</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.name}>
                  <TableCell className="font-medium">{row.name}</TableCell>
                  <TableCell className="text-muted-foreground">{row.region}</TableCell>
                  <TableCell className="text-end tabular-nums">{row.latency}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="grid gap-2">
          <span className="text-xs font-medium text-muted-foreground">Plain</span>
          <Table variant="plain" size={size}>
            <TableHeader>
              <TableRow>
                <TableHead>Service</TableHead>
                <TableHead>Region</TableHead>
                <TableHead className="text-end">Latency</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.name}>
                  <TableCell className="font-medium">{row.name}</TableCell>
                  <TableCell className="text-muted-foreground">{row.region}</TableCell>
                  <TableCell className="text-end tabular-nums">{row.latency}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </ExampleSizeLayout>
  );
}

export { TableVariantsDemo };

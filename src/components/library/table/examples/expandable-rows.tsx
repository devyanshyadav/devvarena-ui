'use client';

import { Fragment, useId, useState } from 'react';
import { Button } from '@/components/library/button';
import { DvCaretRight } from '@/components/library/dv-icons';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/library/table';

const orders = [
  {
    id: 'ORD-7024',
    customer: 'Jordan Ellis',
    date: '2026-10-08',
    dateLabel: 'Oct 8, 2026',
    total: '$126.40',
    items: '4 items',
    shipping: 'Priority, 1 day',
    address: 'Denver, CO',
  },
  {
    id: 'ORD-7023',
    customer: 'Mika Chen',
    date: '2026-10-07',
    dateLabel: 'Oct 7, 2026',
    total: '$76.50',
    items: '2 items',
    shipping: 'Standard, 5 days',
    address: 'Seattle, WA',
  },
  {
    id: 'ORD-7022',
    customer: 'Avery Brooks',
    date: '2026-10-06',
    dateLabel: 'Oct 6, 2026',
    total: '$42.00',
    items: '1 item',
    shipping: 'Store pickup',
    address: 'Austin, TX',
  },
];

function TableExpandableRowsDemo() {
  const id = useId();
  const [expandedOrder, setExpandedOrder] = useState<string | null>(orders[0].id);

  return (
    <>
      <style>{`
        @keyframes table-example-expand-order {
          from { grid-template-rows: 0fr; opacity: 0; }
          to { grid-template-rows: 1fr; opacity: 1; }
        }
      `}</style>
      <Table aria-label="Orders" className="min-w-[31rem]">
        <TableHeader>
          <TableRow>
            <TableHead scope="col">
              <span className="sr-only">Details</span>
            </TableHead>
            <TableHead scope="col">Order</TableHead>
            <TableHead scope="col">Customer</TableHead>
            <TableHead scope="col">Date</TableHead>
            <TableHead scope="col" className="text-end">
              Total
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => {
            const expanded = expandedOrder === order.id;
            const detailsId = `${id}-${order.id}`;

            return (
              <Fragment key={order.id}>
                <TableRow>
                  <TableCell className="w-14">
                    <Button
                      aria-label={`Order ${order.id} details`}
                      aria-expanded={expanded}
                      aria-controls={expanded ? detailsId : undefined}
                      size="icon-xs"
                      variant="ghost"
                      className="aria-expanded:bg-accent"
                      onClick={() => setExpandedOrder(expanded ? null : order.id)}
                    >
                      <DvCaretRight
                        aria-hidden="true"
                        className="transition-transform in-aria-expanded:rotate-90 motion-reduce:transition-none"
                      />
                    </Button>
                  </TableCell>
                  <TableCell className="font-medium whitespace-nowrap">{order.id}</TableCell>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell className="whitespace-nowrap text-muted-foreground">
                    <time dateTime={order.date}>{order.dateLabel}</time>
                  </TableCell>
                  <TableCell className="text-end tabular-nums">{order.total}</TableCell>
                </TableRow>
                {expanded && (
                  <TableRow id={detailsId} className="animate-none bg-muted/40">
                    <TableCell className="py-0!" />
                    <TableCell colSpan={4} className="py-0!">
                      <div className="grid grid-rows-[1fr] motion-safe:animate-[table-example-expand-order_250ms_ease-out]">
                        <div className="min-h-0 overflow-hidden">
                          <dl className="grid grid-cols-3 gap-3 py-3.5">
                            <div>
                              <dt className="text-xs text-muted-foreground">Items</dt>
                              <dd className="mt-1">{order.items}</dd>
                            </div>
                            <div>
                              <dt className="text-xs text-muted-foreground">Shipping</dt>
                              <dd className="mt-1">{order.shipping}</dd>
                            </div>
                            <div>
                              <dt className="text-xs text-muted-foreground">Address</dt>
                              <dd className="mt-1">{order.address}</dd>
                            </div>
                          </dl>
                        </div>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </Fragment>
            );
          })}
        </TableBody>
      </Table>
    </>
  );
}

export { TableExpandableRowsDemo };

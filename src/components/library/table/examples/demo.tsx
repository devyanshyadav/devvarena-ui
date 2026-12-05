import { Badge } from '@/components/library/badge';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/library/table';

const invoices = [
  { id: 'INV-001', customer: 'Acme Corp', status: 'Paid', method: 'Card', amount: '$250.00' },
  { id: 'INV-002', customer: 'Globex Inc', status: 'Pending', method: 'ACH', amount: '$150.00' },
  { id: 'INV-003', customer: 'Soylent Co', status: 'Paid', method: 'Wire', amount: '$350.00' },
  { id: 'INV-004', customer: 'Initech', status: 'Failed', method: 'Card', amount: '$450.00' },
] as const;

const statusMap = {
  Paid: 'success',
  Pending: 'warning',
  Failed: 'error',
} as const;

function TableDemo() {
  return (
    <div className="w-full">
      <Table striped className="w-full">
        <TableHeader>
          <TableRow>
            <TableHead>Invoice</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Method</TableHead>
            <TableHead className="text-end">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((invoice) => (
            <TableRow key={invoice.id}>
              <TableCell className="font-medium tabular-nums">{invoice.id}</TableCell>
              <TableCell>{invoice.customer}</TableCell>
              <TableCell>
                <Badge size="sm" status={statusMap[invoice.status]}>
                  {invoice.status}
                </Badge>
              </TableCell>
              <TableCell className="text-muted-foreground">{invoice.method}</TableCell>
              <TableCell className="text-end tabular-nums">{invoice.amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={4}>Total</TableCell>
            <TableCell className="text-end tabular-nums">$1,200.00</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
      <TableCaption>A list of your recent invoices.</TableCaption>
    </div>
  );
}

export { TableDemo };

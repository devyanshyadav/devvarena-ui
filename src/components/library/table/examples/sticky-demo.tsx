import { Badge } from '@/components/library/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/library/table';

const deployments = [
  {
    id: 'dep-101',
    service: 'api-gateway',
    region: 'us-east-1',
    commit: 'a1b2c3d',
    author: 'Ada Lovelace',
    duration: '42s',
    status: 'Healthy',
  },
  {
    id: 'dep-102',
    service: 'auth-service',
    region: 'eu-west-1',
    commit: 'e4f5g6h',
    author: 'Alan Turing',
    duration: '38s',
    status: 'Healthy',
  },
  {
    id: 'dep-103',
    service: 'billing-worker',
    region: 'us-west-2',
    commit: 'i7j8k9l',
    author: 'Grace Hopper',
    duration: '1m 12s',
    status: 'Degraded',
  },
  {
    id: 'dep-104',
    service: 'media-cdn',
    region: 'ap-south-1',
    commit: 'm0n1o2p',
    author: 'Linus Torvalds',
    duration: '29s',
    status: 'Healthy',
  },
  {
    id: 'dep-105',
    service: 'search-index',
    region: 'eu-central-1',
    commit: 'q3r4s5t',
    author: 'Margaret Hamilton',
    duration: '54s',
    status: 'Healthy',
  },
  {
    id: 'dep-106',
    service: 'webhooks-edge',
    region: 'us-east-1',
    commit: 'u6v7w8x',
    author: 'Ken Thompson',
    duration: '31s',
    status: 'Healthy',
  },
] as const;

function TableStickyDemo() {
  return (
    <Table
      size="sm"
      containerProps={{ className: 'max-h-56 overflow-y-auto' }}
      className="min-w-[44rem]"
    >
      <TableHeader sticky>
        <TableRow>
          <TableHead sticky="start">Service</TableHead>
          <TableHead>Region</TableHead>
          <TableHead>Commit</TableHead>
          <TableHead>Author</TableHead>
          <TableHead sticky="end">Duration</TableHead>
          <TableHead className="text-end">Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {deployments.map((row) => (
          <TableRow key={row.id}>
            <TableCell sticky="start" className="font-medium">
              {row.service}
            </TableCell>
            <TableCell className="text-muted-foreground">{row.region}</TableCell>
            <TableCell className="font-mono text-xs">{row.commit}</TableCell>
            <TableCell>{row.author}</TableCell>
            <TableCell className="tabular-nums">{row.duration}</TableCell>
            <TableCell sticky="end" className="text-end">
              <Badge size="sm" status={row.status === 'Healthy' ? 'success' : 'warning'}>
                {row.status}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter sticky>
        <TableRow>
          <TableCell sticky="start" colSpan={5}>
            6 deployments
          </TableCell>
          <TableCell sticky="end" className="text-end tabular-nums">
            5 healthy
          </TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}

export { TableStickyDemo };

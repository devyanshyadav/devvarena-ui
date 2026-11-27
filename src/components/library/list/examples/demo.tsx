'use client';

import { Badge } from '@/components/library/badge';
import { Button } from '@/components/library/button';
import {
  List,
  ListDescription,
  ListFooter,
  ListHeader,
  ListItem,
  ListItemAction,
  ListItemContent,
  ListItemDescription,
  ListItemMedia,
  ListItems,
  ListItemTitle,
  ListTitle,
} from '@/components/library/list';
import { CloudUploadIcon, FolderIcon, GlobeIcon, LockIcon } from '@/components/library/soft-icons';

const services = [
  {
    id: 'edge',
    name: 'Edge CDN',
    detail: '32 global PoPs active',
    status: 'Healthy',
    variant: 'soft' as const,
    icon: GlobeIcon,
  },
  {
    id: 'storage',
    name: 'Object Storage',
    detail: '142.8 GB of 500 GB used',
    status: 'Synced',
    variant: 'outline' as const,
    icon: FolderIcon,
  },
  {
    id: 'vault',
    name: 'Secrets Vault',
    detail: 'Last rotated 4 hours ago',
    status: 'Encrypted',
    variant: 'soft' as const,
    icon: LockIcon,
  },
  {
    id: 'builds',
    name: 'Deploy Pipeline',
    detail: 'Auto-deploys on main branch',
    status: 'Ready',
    variant: 'outline' as const,
    icon: CloudUploadIcon,
  },
];

function ListDemo() {
  return (
    <List>
      <ListHeader separator className="flex-row items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <ListTitle>Infrastructure services</ListTitle>
          <ListDescription>Live status across your production cluster.</ListDescription>
        </div>
        <Badge variant="soft" size="sm" className="shrink-0">
          4 active
        </Badge>
      </ListHeader>

      <ListItems>
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <ListItem key={service.id}>
              <ListItemMedia>
                <Icon aria-hidden="true" />
              </ListItemMedia>
              <ListItemContent>
                <ListItemTitle>{service.name}</ListItemTitle>
                <ListItemDescription>{service.detail}</ListItemDescription>
              </ListItemContent>
              <ListItemAction>
                <Badge variant={service.variant} size="sm">
                  {service.status}
                </Badge>
              </ListItemAction>
            </ListItem>
          );
        })}
      </ListItems>

      <ListFooter>
        <span>Updated just now</span>
        <Button type="button" variant="outline" size="sm">
          Manage cluster
        </Button>
      </ListFooter>
    </List>
  );
}

export { ListDemo };

'use client';

import { Fragment, useState } from 'react';
import {
  List,
  ListDescription,
  ListHeader,
  ListItemContent,
  ListItemDescription,
  ListItemMedia,
  ListItemMeta,
  ListItemTitle,
  ListOption,
  ListOptionSeparator,
  ListOptions,
  ListTitle,
} from '@/components/library/list';
import {
  BellIcon,
  CaretRightIcon,
  LockIcon,
  SlidersIcon,
  UsersIcon,
} from '@/components/library/soft-icons';

const settingsRows = [
  {
    id: 'general',
    title: 'Workspace settings',
    description: 'Name, domain, and default region preferences.',
    meta: 'Updated 2d ago',
    icon: SlidersIcon,
  },
  {
    id: 'members',
    title: 'Team & permissions',
    description: 'Manage 14 active members and SSO roles.',
    meta: '14 seats',
    icon: UsersIcon,
  },
  {
    id: 'security',
    title: 'Security & audit log',
    description: '2FA enforcement and API key rotation.',
    meta: 'Enforced',
    icon: LockIcon,
  },
  {
    id: 'notifications',
    title: 'Alert channels',
    description: 'Configure webhook and email delivery rules.',
    meta: '3 active',
    icon: BellIcon,
  },
];

function ListInteractiveDemo() {
  const [selectedId, setSelectedId] = useState<string | null>('general');

  return (
    <List>
      <ListHeader separator>
        <ListTitle>Workspace navigation</ListTitle>
        <ListDescription>
          Use Arrow Up/Down or hover across rows. Alert channels is disabled.
        </ListDescription>
      </ListHeader>

      <ListOptions
        aria-label="Workspace navigation"
        value={selectedId}
        onValueChange={setSelectedId}
      >
        {settingsRows.map((row, index) => {
          const Icon = row.icon;
          const isSelected = selectedId === row.id;
          return (
            <Fragment key={row.id}>
              {index === 2 && <ListOptionSeparator />}
              <ListOption value={row.id} label={row.title} disabled={row.id === 'notifications'}>
                <ListItemMedia
                  className={
                    isSelected ? 'border-primary/40 bg-primary/10 text-primary' : undefined
                  }
                >
                  <Icon aria-hidden="true" />
                </ListItemMedia>
                <ListItemContent>
                  <ListItemTitle>{row.title}</ListItemTitle>
                  <ListItemDescription>{row.description}</ListItemDescription>
                </ListItemContent>
                <ListItemMeta>{row.meta}</ListItemMeta>
                <CaretRightIcon
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted-foreground rtl:rotate-180"
                />
              </ListOption>
            </Fragment>
          );
        })}
      </ListOptions>
    </List>
  );
}

export { ListInteractiveDemo };

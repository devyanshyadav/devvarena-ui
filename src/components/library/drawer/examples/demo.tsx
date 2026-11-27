'use client';

import { Fragment, useState } from 'react';
import { Badge } from '@/components/library/badge';
import {
  Drawer,
  DrawerBackdrop,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHandle,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/library/drawer';
import { Separator } from '@/components/library/separator';
import { ActivityIcon } from '@/components/library/soft-icons';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/surface-inset';

const events = [
  {
    id: '1',
    title: 'Deployed v2.14.0 to production',
    meta: 'Inès Moreau · 4m ago',
    status: 'success' as const,
    label: 'Live',
  },
  {
    id: '2',
    title: 'Merged PR #418: Drawer scroll fade',
    meta: 'Kofi Mensah · 22m ago',
    status: 'info' as const,
    label: 'Merged',
  },
  {
    id: '3',
    title: 'Updated semantic spacing tokens',
    meta: 'Wren Takahashi · 1h ago',
    status: 'neutral' as const,
    label: 'Design',
  },
  {
    id: '4',
    title: 'Staging build latency warning',
    meta: 'CI Bot · 2h ago',
    status: 'warning' as const,
    label: 'Warning',
  },
  {
    id: '5',
    title: 'Invited 2 teammates to Engineering',
    meta: 'Hollis Grant · 4h ago',
    status: 'neutral' as const,
    label: 'Team',
  },
  {
    id: '6',
    title: 'Published @acme/ui@0.9.4',
    meta: 'Release Bot · Yesterday',
    status: 'success' as const,
    label: 'Published',
  },
  {
    id: '7',
    title: 'Rotated API signing keys',
    meta: 'Security · 2d ago',
    status: 'info' as const,
    label: 'Security',
  },
  {
    id: '8',
    title: 'Archived Q3 milestone board',
    meta: 'Hollis Grant · 3d ago',
    status: 'neutral' as const,
    label: 'Archived',
  },
];

function DrawerDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');

  return (
    <ExampleSizeLayout label="Drawer size" size={size} onSizeChange={setSize}>
      <Drawer side="end" size={size}>
        <DrawerTrigger>
          <ActivityIcon aria-hidden="true" />
          Workspace activity
        </DrawerTrigger>
        <DrawerBackdrop />
        <DrawerContent>
          <DrawerHandle aria-label="Drag activity drawer" />
          <DrawerHeader separator>
            <DrawerTitle>Workspace activity</DrawerTitle>
            <DrawerClose />
            <DrawerDescription>Recent deployments, merges, and team updates.</DrawerDescription>
          </DrawerHeader>
          <DrawerBody>
            <ul className="m-0 list-none p-0">
              {events.map((event, index) => (
                <Fragment key={event.id}>
                  {index > 0 && (
                    <li aria-hidden="true" className="my-2.5">
                      <Separator />
                    </li>
                  )}
                  <li className="flex items-start justify-between gap-3 py-1">
                    <div className="min-w-0">
                      <p className="m-0 text-sm font-medium text-foreground">{event.title}</p>
                      <p className="m-0 mt-0.5 text-xs text-muted-foreground">{event.meta}</p>
                    </div>
                    <Badge size="xs" status={event.status} icon={null} className="shrink-0">
                      {event.label}
                    </Badge>
                  </li>
                </Fragment>
              ))}
            </ul>
          </DrawerBody>
          <DrawerFooter>
            <DrawerClose variant="primary" size="sm">
              Done
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </ExampleSizeLayout>
  );
}

export { DrawerDemo };

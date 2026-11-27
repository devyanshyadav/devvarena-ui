'use client';

import { Fragment } from 'react';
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
import { MapPinIcon } from '@/components/library/soft-icons';

const updates = [
  { time: 'Today, 09:42', title: 'Out for delivery', location: 'San Francisco, CA', active: true },
  { time: 'Today, 06:15', title: 'Arrived at local depot', location: 'Oakland, CA' },
  { time: 'Yesterday, 22:10', title: 'Departed regional hub', location: 'Sacramento, CA' },
  { time: 'Yesterday, 14:30', title: 'In transit', location: 'Reno, NV' },
  { time: 'Nov 22, 18:05', title: 'Cleared sorting facility', location: 'Salt Lake City, UT' },
  { time: 'Nov 21, 11:20', title: 'Picked up by courier', location: 'Denver, CO' },
  { time: 'Nov 20, 16:45', title: 'Shipping label created', location: 'Denver, CO' },
];

function DrawerSnapPointsDemo() {
  return (
    <Drawer snapPoints={[0.38, 0.78]} defaultSnapPoint={0.38} expandOnScroll>
      <DrawerTrigger>
        <MapPinIcon aria-hidden="true" />
        Track delivery
      </DrawerTrigger>
      <DrawerBackdrop />
      <DrawerContent className="h-[78dvh]" initialFocus="content">
        <DrawerHandle aria-label="Resize delivery updates" />
        <DrawerHeader separator>
          <div className="flex items-center gap-2">
            <DrawerTitle>Order #8492</DrawerTitle>
            <Badge size="xs" status="info" icon={null}>
              Out for delivery
            </Badge>
          </div>
          <DrawerClose />
          <DrawerDescription>
            Drag the handle or scroll the timeline to expand from 38% to 78%.
          </DrawerDescription>
        </DrawerHeader>
        <DrawerBody>
          <ol className="m-0 list-none p-0">
            {updates.map((update, index) => (
              <Fragment key={update.time}>
                {index > 0 && (
                  <li aria-hidden="true" className="my-2.5">
                    <Separator />
                  </li>
                )}
                <li className="flex items-start justify-between gap-3 py-1">
                  <div className="min-w-0">
                    <p className="m-0 text-sm font-medium text-foreground">{update.title}</p>
                    <p className="m-0 mt-0.5 text-xs text-muted-foreground">{update.location}</p>
                  </div>
                  <span className="shrink-0 text-xs text-muted-foreground">{update.time}</span>
                </li>
              </Fragment>
            ))}
          </ol>
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose size="sm">Close tracking</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export { DrawerSnapPointsDemo };

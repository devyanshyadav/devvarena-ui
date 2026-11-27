'use client';

import { useState } from 'react';
import {
  List,
  ListHeader,
  ListItem,
  ListItems,
  ListItemTitle,
  ListTitle,
} from '@/components/library/list';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/surface-inset';

function ListSizesDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');
  return (
    <ExampleSizeLayout label="List size" size={size} onSizeChange={setSize}>
      <List size={size} aria-label="Workspace activity">
        <ListHeader>
          <ListTitle>Workspace activity</ListTitle>
        </ListHeader>
        <ListItems>
          <ListItem>
            <ListItemTitle>Release notes published</ListItemTitle>
          </ListItem>
          <ListItem>
            <ListItemTitle>Design review scheduled</ListItemTitle>
          </ListItem>
        </ListItems>
      </List>
    </ExampleSizeLayout>
  );
}

export { ListSizesDemo };

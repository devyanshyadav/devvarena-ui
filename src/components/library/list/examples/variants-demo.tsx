'use client';

import {
  List,
  ListDescription,
  ListEmpty,
  ListHeader,
  ListItem,
  ListItemContent,
  ListItemDescription,
  ListItemMeta,
  ListItems,
  ListItemTitle,
  ListTitle,
} from '@/components/library/list';
import { FolderIcon } from '@/components/library/soft-icons';

function ListVariantsDemo() {
  return (
    <div className="grid w-full max-w-lg gap-6">
      <List variant="inset">
        <ListHeader separator>
          <ListTitle>Inset surface</ListTitle>
          <ListDescription>Muted secondary container for grouped metadata.</ListDescription>
        </ListHeader>

        <ListItems slidingHighlight={false}>
          <ListItem>
            <ListItemContent>
              <ListItemTitle>Deployment region</ListItemTitle>
              <ListItemDescription>Primary compute availability zone</ListItemDescription>
            </ListItemContent>
            <ListItemMeta>us-east-1</ListItemMeta>
          </ListItem>
          <ListItem>
            <ListItemContent>
              <ListItemTitle>Node runtime</ListItemTitle>
              <ListItemDescription>Active container runtime target</ListItemDescription>
            </ListItemContent>
            <ListItemMeta>v22.11.0</ListItemMeta>
          </ListItem>
        </ListItems>
      </List>

      <List variant="card">
        <ListHeader separator>
          <ListTitle>Archived releases</ListTitle>
          <ListDescription>Empty list fallback with custom icon and copy.</ListDescription>
        </ListHeader>
        <ListEmpty>
          <FolderIcon aria-hidden="true" className="mb-2 size-6 text-muted-foreground/70" />
          <p className="m-0 font-medium text-foreground">No archived releases</p>
          <p className="m-0 mt-1 text-xs text-muted-foreground">
            Completed deployments moved to archive will appear here.
          </p>
        </ListEmpty>
      </List>
    </div>
  );
}

export { ListVariantsDemo };

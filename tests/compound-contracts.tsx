// Compile-only public API regressions, included in the project's normal TypeScript check.
import { createRef } from 'react';
import { buttonVariants } from '../src/components/library/button';
import { Card, CardTitle } from '../src/components/library/card';
import {
  createMenuController,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '../src/components/library/dropdown-menu';
import {
  FileInput,
  FileInputItem,
  FileInputItemRemove,
  FileInputList,
  FileInputTrigger,
} from '../src/components/library/file-upload';
import {
  createPopoverController,
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from '../src/components/library/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectList,
  SelectTrigger,
  SelectValue,
} from '../src/components/library/select';
import { TicketCard, TicketCardTitle } from '../src/components/library/ticket-card';
import {
  WalletCard,
  WalletCardBalance,
  WalletCardDisclosure,
  WalletCardLabel,
  WalletCardPocket,
  WalletCardSummary,
  WalletCardTrigger,
} from '../src/components/library/wallet-card';
import { cn } from '../src/lib/utils';

/** Not mounted by the app or tests. TypeScript checks these consumer compositions. */
export function compoundContractTypes() {
  const heading = createRef<HTMLHeadingElement>();
  const popup = createRef<HTMLDivElement>();
  const menuController = createMenuController<{ id: string }>();
  const popoverHandle = createPopoverController<{ id: string }>();
  return (
    <>
      <TicketCard ref={createRef<HTMLElement>()} dir="rtl">
        <TicketCardTitle as="h2" ref={heading}>
          Receipt
        </TicketCardTitle>
      </TicketCard>
      <WalletCard ref={createRef<HTMLElement>()} motion="none">
        <WalletCardPocket>
          <WalletCardSummary>
            <WalletCardLabel>Balance</WalletCardLabel>
            <WalletCardBalance>$20</WalletCardBalance>
          </WalletCardSummary>
          <WalletCardDisclosure
            ref={createRef<HTMLDetailsElement>()}
            onToggle={(event) => event.currentTarget.open}
          >
            <WalletCardTrigger ref={createRef<HTMLElement>()} />
          </WalletCardDisclosure>
        </WalletCardPocket>
      </WalletCard>
      <Card ref={createRef<HTMLElement>()}>
        <CardTitle ref={heading} as="h2">
          Designer
        </CardTitle>
        <a
          ref={createRef<HTMLAnchorElement>()}
          href="/apply"
          onClick={(event) => event.currentTarget.href}
          className={cn(buttonVariants())}
        >
          Apply
        </a>
        <button ref={createRef<HTMLButtonElement>()} type="button" aria-label="Save Designer" />
      </Card>
      <FileInput
        name="assets"
        form="project"
        onValueChange={(files) => {
          files satisfies File[];
        }}
      >
        <FileInputTrigger ref={createRef<HTMLButtonElement>()} />
        <FileInputList>
          <FileInputItem ref={createRef<HTMLDivElement>()}>
            <FileInputItemRemove ref={createRef<HTMLButtonElement>()} />
          </FileInputItem>
        </FileInputList>
      </FileInput>
      <Select<number, true>
        presentation="popover"
        multiple
        items={[{ value: 1, label: 'One' }]}
        value={[1]}
        onValueChange={(value) => value satisfies number[]}
      >
        <SelectTrigger
          ref={createRef<HTMLButtonElement>()}
          className={(state) => (state.open ? 'open' : 'closed')}
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent ref={popup}>
          <SelectList ref={createRef<HTMLDivElement>()} className={() => 'consumer-list'}>
            <SelectItem value={1} description="First">
              First
              <SelectItemIndicator />
            </SelectItem>
          </SelectList>
        </SelectContent>
      </Select>
      <DropdownMenu controller={menuController} presentation="popover">
        <DropdownMenuTrigger payload={{ id: 'project' }} ref={createRef<HTMLButtonElement>()}>
          Actions
        </DropdownMenuTrigger>
        <DropdownMenuContent<{ id: string }>
          ref={popup}
          className={(state) => (state.open ? 'open' : '')}
        >
          {({ payload }) => payload?.id}
        </DropdownMenuContent>
      </DropdownMenu>
      <Popover controller={popoverHandle} presentation="popover">
        <PopoverTrigger payload={{ id: 'hint' }}>Help</PopoverTrigger>
        <PopoverContent<{ id: string }>
          ref={popup}
          arrow={false}
          mobileTitle="Help"
          mobileCloseLabel="Dismiss help"
          className={(state) => (state.open ? 'open' : '')}
          style={(state) => ({ opacity: state.open ? 1 : 0 })}
        >
          {({ payload }) => <PopoverTitle>{payload?.id}</PopoverTitle>}
        </PopoverContent>
      </Popover>
    </>
  );
}

// Appearance example helpers must target underlying native elements.
import {
  AccentColorOption,
  ThemePreviewOption,
} from '../src/components/library/appearance-settings/examples/helper';

const appearanceFormRef = createRef<HTMLFormElement>();
const appearanceRadioRef = createRef<HTMLButtonElement>();
export const appearanceContracts = (
  <Card>
    <form
      ref={appearanceFormRef}
      className="contents"
      onSubmit={(event) => {
        event.preventDefault();
      }}
    >
      <ThemePreviewOption ref={appearanceRadioRef} value="dark" preview="dark" label="Dark" />
      <AccentColorOption value="violet" color="#7650cc" label="Violet" />
    </form>
  </Card>
);

import {
  NotificationInbox,
  NotificationInboxItem,
  NotificationInboxList,
  NotificationInboxPanel,
  NotificationInboxTab,
  NotificationInboxTabList,
  NotificationInboxTabs,
} from '../src/components/library/notification-inbox';

const inboxRef = createRef<HTMLElement>();
const inboxListRef = createRef<HTMLUListElement>();
const inboxItemRef = createRef<HTMLLIElement>();
export const inboxContracts = (
  <NotificationInbox ref={inboxRef}>
    <NotificationInboxTabs
      value="inbox"
      onValueChange={(value) => {
        void value;
      }}
    >
      <NotificationInboxTabList aria-label="Views">
        <NotificationInboxTab
          value="inbox"
          className={(state) => (state.selected ? 'font-bold' : '')}
        >
          Inbox
        </NotificationInboxTab>
      </NotificationInboxTabList>
      <NotificationInboxPanel value="inbox">
        <NotificationInboxList
          ref={inboxListRef}
          slidingHighlight={false}
          viewportProps={{
            className: 'max-h-none',
            onScroll: (event) => {
              void event.currentTarget.scrollTop;
            },
          }}
        >
          <NotificationInboxItem ref={inboxItemRef} unread unreadLabel="New">
            Update
          </NotificationInboxItem>
        </NotificationInboxList>
      </NotificationInboxPanel>
    </NotificationInboxTabs>
  </NotificationInbox>
);

// Consumer refs, state classes and controlled primitive contracts remain available.
import { Tabs, TabsList, TabsPanel, TabsTab, TabsViewport } from '@/components/library/tabs';
export function TabsContract() {
  return (
    <Tabs
      value="one"
      activation="automatic"
      onValueChange={(_value, details) => {
        if (details.reason === 'imperative') details.cancel();
      }}
      ref={createRef<HTMLDivElement>()}
    >
      <TabsList
        variant="connected"
        ref={createRef<HTMLDivElement>()}
        className={(state) => state.orientation}
      >
        <TabsTab
          value="one"
          ref={createRef<HTMLButtonElement>()}
          className={(state) => (state.selected ? 'selected' : '')}
        >
          One
        </TabsTab>
      </TabsList>
      <TabsViewport slide ref={createRef<HTMLDivElement>()}>
        <TabsPanel value="one" keepMounted ref={createRef<HTMLDivElement>()}>
          Panel
        </TabsPanel>
      </TabsViewport>
    </Tabs>
  );
}

import { Input } from '../src/components/library/input';
import { Label } from '../src/components/library/label';

const inputRef = createRef<HTMLInputElement>();
const inputContainerRef = createRef<HTMLDivElement>();
export function InputContract() {
  return (
    <div className="relative grid w-full min-w-0 gap-2">
      <Label htmlFor="input-contract" variant="wave">
        Work email
      </Label>
      <Input
        ref={inputRef}
        id="input-contract"
        name="email"
        type="email"
        form="contract-form"
        size="lg"
        htmlSize={24}
        variant="underline"
        autoComplete="email"
        required
        defaultValue="alex@example.com"
        onChange={(event) => {
          const value: string = event.currentTarget.value;
          void value;
        }}
        containerProps={{ ref: inputContainerRef, className: 'w-full' }}
      />
    </div>
  );
}

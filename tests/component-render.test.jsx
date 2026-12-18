import { describe, expect, test } from 'bun:test';
import { useId } from 'react';
import { renderToStaticMarkup as render } from 'react-dom/server';
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '../src/components/library/accordion';
import { useAudioPlayer, useAudioPlayerProgress } from '../src/components/library/audio-player';
import { Badge } from '../src/components/library/badge';
import { Button, buttonVariants } from '../src/components/library/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardMedia,
  CardSubtitle,
  CardTitle,
} from '../src/components/library/card';
import { Checkbox, CheckboxGroup, CheckboxIndicator } from '../src/components/library/checkbox';
import {
  Dialog,
  DialogAction,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../src/components/library/dialog';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuItemIndicator,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../src/components/library/dropdown-menu';
import {
  FileInput,
  FileInputItem,
  FileInputList,
  FileInputTrigger,
} from '../src/components/library/file-input';
import { Input } from '../src/components/library/input';
import { InputGroup, InputGroupItem, InputGroupText } from '../src/components/library/input-group';
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
  NumberInputScrubArea,
} from '../src/components/library/number-input';
import {
  OTPInput,
  OTPInputGroup,
  OTPInputSeparator,
  OTPInputSlot,
} from '../src/components/library/otp-input';
import {
  Popover,
  PopoverAction,
  PopoverContent,
  PopoverList,
  PopoverTitle,
  PopoverTrigger,
} from '../src/components/library/popover';
import { Radio, RadioGroup, RadioIndicator } from '../src/components/library/radio';
import { Rating, RatingItem } from '../src/components/library/rating';
import {
  Select,
  SelectContent,
  SelectDescription,
  SelectField,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '../src/components/library/select';
import { Slider as LibrarySlider } from '../src/components/library/slider';
import {
  TicketBarcode,
  TicketCard,
  TicketCardContent,
  TicketCardDetail,
  TicketCardDetails,
  TicketCardFooter,
  TicketCardHeader,
  TicketCardLabel,
  TicketCardPayment,
  TicketCardStub,
  TicketCardTitle,
  TicketCardValue,
} from '../src/components/library/ticket-card';
import { Toggle, ToggleGroup, ToggleIcon } from '../src/components/library/toggle';
import { TokenInput, TokenInputEditor } from '../src/components/library/token-input';
import {
  WalletCard,
  WalletCardAccount,
  WalletCardAccountItem,
  WalletCardAccountName,
  WalletCardAccounts,
  WalletCardBalance,
  WalletCardDisclosure,
  WalletCardLabel,
  WalletCardPocket,
  WalletCardStack,
  WalletCardSummary,
  WalletCardTrigger,
} from '../src/components/library/wallet-card';
import { cn } from '../src/lib/utils';

function NamedTicket({ title, children }) {
  const titleId = useId();
  return (
    <TicketCard aria-labelledby={titleId}>
      <TicketCardHeader>
        <TicketCardTitle id={titleId}>{title}</TicketCardTitle>
      </TicketCardHeader>
      <TicketCardContent>{children}</TicketCardContent>
    </TicketCard>
  );
}

function CompoundUploadFixture() {
  return (
    <FileInput name="assets" form="project">
      <FileInputTrigger>Browse project files</FileInputTrigger>
    </FileInput>
  );
}

test('pill switch renders checked state, named form input, and thumb', async () => {
  const { Switch, SwitchThumb } = await import('../src/components/library/switch');
  const html = render(
    <Switch aria-label="Weekly digest" name="digest" value="weekly" form="settings" defaultChecked>
      <SwitchThumb />
    </Switch>,
  );
  expect(html).toContain('role="switch"');
  expect(html).toContain('aria-checked="true"');
  expect(html).toContain('data-slot="switch-thumb"');
  const input = html.match(/<input[^>]*>/)?.[0];
  expect(input).toContain('name="digest"');
  expect(input).toContain('form="settings"');
  expect(input).toContain('value="weekly"');
  expect(input).toContain('checked=""');
});

describe('component server-render contracts (not browser interaction tests)', () => {
  test('popover triggers are named non-submit buttons with closed initial state', () => {
    const html = render(
      <form>
        <Popover>
          <PopoverTrigger>Variable help</PopoverTrigger>
        </Popover>
      </form>,
    );
    expect(html).toContain('type="button"');
    expect(html).toContain('aria-haspopup="dialog"');
    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain('Variable help');
  });

  test('popover supports native presentation options on the server', () => {
    for (const [config, presentation] of [
      [{}, 'popover'],
      [{ presentation: 'auto' }, 'popover'],
      [{ presentation: 'popover' }, 'popover'],
      [{ presentation: 'sheet' }, 'sheet'],
    ]) {
      const html = render(
        <Popover open {...config}>
          <PopoverTrigger>Help</PopoverTrigger>
          <PopoverContent>Help content</PopoverContent>
        </Popover>,
      );
      expect(html).toContain(`data-presentation="${presentation}"`);
    }
  });

  test('popover preserves controlled and uncontrolled initial open state and ARIA IDs', () => {
    for (const props of [{ defaultOpen: true }, { open: true }, { open: false }]) {
      const html = render(
        <Popover {...props}>
          <PopoverTrigger>Insights</PopoverTrigger>
          <PopoverContent>
            <PopoverTitle>Report details</PopoverTitle>
          </PopoverContent>
        </Popover>,
      );
      const open = props.open ?? props.defaultOpen;
      expect(html).toContain(`aria-expanded="${open}"`);
      if (open) {
        const contentId = html.match(/aria-controls="([^"]+)"/)?.[1];
        const titleId = html.match(/aria-labelledby="([^"]+)"/)?.[1];
        expect(contentId).toBeTruthy();
        expect(titleId).toBeTruthy();
        expect(html).toContain(`id="${contentId}"`);
        expect(html).toContain(`id="${titleId}"`);
      }
    }
  });

  test('popover trigger composition preserves disabled state and caller attributes', () => {
    const html = render(
      <Popover>
        <PopoverTrigger
          disabled
          aria-label="Unavailable help"
          data-consumer="retained"
          render={<button type="button" className="consumer-trigger" />}
        >
          Help
        </PopoverTrigger>
      </Popover>,
    );
    expect((html.match(/<button/g) ?? []).length).toBe(1);
    expect(html).toContain('disabled=""');
    expect(html).toContain('aria-label="Unavailable help"');
    expect(html).toContain('data-consumer="retained"');
    expect(html).toContain('consumer-trigger');
  });

  test('popover action preserves native button semantics and caller classes', () => {
    const html = render(
      <form>
        <PopoverList>
          <PopoverAction disabled name="intent" value="share" className="consumer-disabled">
            Share file
          </PopoverAction>
          <PopoverAction type="submit" name="intent" value="save">
            Save
          </PopoverAction>
        </PopoverList>
      </form>,
    );
    expect(html).toContain('type="button"');
    expect(html).toContain('type="submit"');
    expect(html).toContain('disabled=""');
    expect(html).toContain('consumer-disabled');
    expect(html).toContain('data-popover-action=""');
    expect(html).toContain('name="intent"');
    expect(html).toContain('value="share"');
    expect(html).not.toContain('role="menuitem"');
    expect(html).not.toContain('role="listbox"');
  });

  test('popover instances keep independent trigger IDs and preserve icon-only trigger names', () => {
    const html = render(
      <>
        <Popover>
          <PopoverTrigger aria-label="Open support">?</PopoverTrigger>
        </Popover>
        <Popover>
          <PopoverTrigger aria-label="Open insights">+</PopoverTrigger>
        </Popover>
      </>,
    );
    const ids = [...html.matchAll(/<button[^>]* id="([^"]+)"/g)].map((match) => match[1]);
    expect(ids.length).toBe(2);
    expect(new Set(ids).size).toBe(2);
    expect(html).toContain('aria-label="Open support"');
    expect(html).toContain('aria-label="Open insights"');
  });

  test('dialog triggers are named non-submit buttons with closed initial state', () => {
    const html = render(
      <form>
        <Dialog>
          <DialogTrigger>Open dialog</DialogTrigger>
        </Dialog>
      </form>,
    );
    expect(html).toContain('type="button"');
    expect(html).toContain('aria-haspopup="dialog"');
    expect(html).toContain('data-closed=""');
  });

  test('dialog controlled and default open states reflect in trigger state attributes', () => {
    for (const props of [{ defaultOpen: true }, { open: true }, { open: false }]) {
      const html = render(
        <Dialog {...props}>
          <DialogTrigger id="deploy">Deploy</DialogTrigger>
        </Dialog>,
      );
      expect(html).toContain((props.open ?? props.defaultOpen) ? 'data-open=""' : 'data-closed=""');
    }
  });

  test('dialog header and footer support separator and custom slot classes', () => {
    const headerHtml = render(
      <Dialog>
        <DialogHeader separator className="custom-header">
          <DialogTitle>Header</DialogTitle>
        </DialogHeader>
      </Dialog>,
    );
    expect(headerHtml).toContain('data-slot="dialog-header"');
    expect(headerHtml).toContain('custom-header');
    expect(headerHtml).toContain('data-slot="separator"');

    const footerHtml = render(
      <DialogFooter separator className="custom-footer">
        <DialogAction>Done</DialogAction>
      </DialogFooter>,
    );
    expect(footerHtml).toContain('data-slot="dialog-footer"');
    expect(footerHtml).toContain('custom-footer');
    expect(footerHtml).toContain('data-slot="separator"');
  });

  test('select preserves selected values and form association without a popup', () => {
    const html = render(
      <Select
        name="tool"
        defaultValue="canvas"
        form="workspace"
        items={[{ value: 'canvas', label: 'Canvas' }]}
      >
        <SelectLabel>Design tool</SelectLabel>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
      </Select>,
    );
    expect(html).toContain('name="tool"');
    expect(html).toContain('form="workspace"');
    expect(html).toContain('>canvas</textarea>');
    expect(html).toContain('Canvas');
    expect(html).toContain('Design tool');
    expect(html).toContain('role="combobox"');
  });

  test('multiple select keeps each value while disabled select exposes disabled state', () => {
    const multiple = render(
      <Select
        multiple
        name="tools"
        defaultValue={['canvas', 'pixel']}
        items={[
          { value: 'canvas', label: 'Canvas' },
          { value: 'pixel', label: 'Pixel' },
        ]}
      >
        <SelectTrigger aria-label="Tools">
          <SelectValue />
        </SelectTrigger>
      </Select>,
    );
    expect(multiple).toContain('value="canvas"');
    expect(multiple).toContain('value="pixel"');
    const disabled = render(
      <Select
        disabled
        name="tool"
        defaultValue="canvas"
        items={[{ value: 'canvas', label: 'Canvas' }]}
      >
        <SelectTrigger aria-label="Tool">
          <SelectValue />
        </SelectTrigger>
      </Select>,
    );
    expect(disabled).toContain('disabled=""');
    expect(disabled).toContain('aria-label="Tool"');
  });

  test('dropdown preserves native trigger semantics and controlled initial association', () => {
    const closed = render(
      <form>
        <DropdownMenu>
          <DropdownMenuTrigger>Project actions</DropdownMenuTrigger>
        </DropdownMenu>
      </form>,
    );
    expect(closed).toContain('type="button"');
    expect(closed).toContain('aria-haspopup="menu"');
    expect(closed).toContain('aria-expanded="false"');
    const open = render(
      <DropdownMenu open>
        <DropdownMenuTrigger id="project-actions" aria-label="Project actions" />
        <DropdownMenuContent>Actions</DropdownMenuContent>
      </DropdownMenu>,
    );
    const disabled = render(
      <DropdownMenu>
        <DropdownMenuTrigger disabled aria-label="Unavailable project actions" />
      </DropdownMenu>,
    );
    expect(disabled).toContain(' disabled=""');
    expect(open).toContain('data-open=""');
    const contentId = open.match(/aria-controls="([^"]+)"/)?.[1];
    expect(contentId).toBeTruthy();
    expect(open).toContain(`role="menu" id="${contentId}"`);
    expect(open).toContain('aria-label="Project actions"');
  });

  test('file input preserves labels and native form association across instances', () => {
    const html = render(
      <>
        <CompoundUploadFixture />
        <CompoundUploadFixture />
      </>,
    );
    expect(html.match(/type="file"/g)).toHaveLength(2);
    expect((html.match(/Browse project files/g) ?? []).length).toBe(2);
    expect(html).toContain('name="assets"');
    expect(html).toContain('form="project"');
  });

  test('file input renders native files and a remove button for each item', () => {
    const html = render(
      <FileInput defaultValue={[new File(['example'], 'draft.pdf')]} multiple>
        <FileInputList aria-label="Selected files">
          <FileInputItem />
        </FileInputList>
      </FileInput>,
    );
    expect(html).toContain('aria-label="Selected files"');
    expect(html).toContain('type="file"');
  });

  test('job supports optional regions and native heading/link contracts without content prop collisions', () => {
    const html = render(
      <Card title="Native tooltip" aria-label="Designer at Studio">
        <CardHeader>
          <CardMedia>S</CardMedia>
          <CardSubtitle>Studio</CardSubtitle>
        </CardHeader>
        <CardContent>
          <CardTitle as="h2" id="designer-role">
            Designer
          </CardTitle>
          <ul aria-label="Job details" className="m-0 mt-2 flex list-none flex-wrap gap-2 p-0">
            <li className="flex min-w-0 max-w-full">
              <Badge
                status="neutral"
                size="sm"
                variant="soft"
                icon={<span className="size-1.5 rounded-full bg-current" />}
                className="[--badge-color:var(--card-accent,var(--primary))]"
              >
                Remote
              </Badge>
            </li>
          </ul>
        </CardContent>
      </Card>,
    );
    expect(html).toContain('title="Native tooltip"');
    expect(html).toContain('<h2');
    expect(html).toContain('id="designer-role"');
    expect(html).toContain('Remote');
    expect(html).not.toContain('data-slot="card-footer"');
    expect(html).not.toContain('href=');
  });

  test('wallet remains usable without a stack or disclosure and keeps native detail semantics', () => {
    const html = render(
      <WalletCard aria-label="Travel fund" className="w-60" material="flat" motion="none">
        <WalletCardPocket>
          <WalletCardSummary>
            <WalletCardLabel>Travel fund</WalletCardLabel>
            <WalletCardBalance>€80.00</WalletCardBalance>
          </WalletCardSummary>
        </WalletCardPocket>
      </WalletCard>,
    );
    expect(html).toContain('<figure');
    expect(html).toContain('<figcaption');
    expect(html).toContain('<dl');
    expect(html).toContain('<dt');
    expect(html).toContain('<dd');
    expect(html).toContain('€80.00');
    expect(html).not.toContain('<details');
    expect(html).not.toContain('data-slot="wallet-card-stack"');
  });

  test('ticket barcode renders encoded SVG, supports value hiding, and rejects unsupported input', () => {
    const html = render(
      <TicketBarcode value="204800618" showValue={false} aria-label="Admission barcode" />,
    );
    expect(html).toContain('aria-label="Admission barcode"');
    expect(html).toContain('shape-rendering="crispEdges"');
    expect(html).toContain('<path fill="currentColor"');
    expect(html).not.toContain('<figcaption');
    expect(html).not.toContain('<img');
    expect(() => render(<TicketBarcode value="" />)).toThrow();
  });

  test('tickets have independent accessible names and semantic metadata', () => {
    const html = render(
      <>
        <NamedTicket title="Event pass">
          <TicketCardDetails>
            <TicketCardDetail>
              <TicketCardLabel>Ticket number</TicketCardLabel>
              <TicketCardValue>204800618</TicketCardValue>
            </TicketCardDetail>
          </TicketCardDetails>
        </NamedTicket>
        <NamedTicket title="Journey" />
      </>,
    );
    const labels = [...html.matchAll(/<article[^>]*aria-labelledby="([^"]+)"/g)].map(
      (match) => match[1],
    );
    expect(labels).toHaveLength(2);
    expect(new Set(labels).size).toBe(2);
    for (const label of labels) expect(html).toContain(`id="${label}"`);
    expect(html).toContain('<dl');
    expect(html).toContain('Ticket number</dt>');
    expect(html).toContain('204800618</dd>');
  });

  test('tickets preserve caller actions and omit optional stub when not supplied', () => {
    const simple = render(
      <TicketCard aria-label="Purchase receipt">
        <TicketCardContent>Receipt</TicketCardContent>
      </TicketCard>,
    );
    expect(simple).toContain('aria-label="Purchase receipt"');
    expect(simple).not.toContain('aria-labelledby=');
    expect(simple).not.toContain('data-slot="ticket-card-icon"');
    expect(simple).not.toContain('data-slot="ticket-card-barcode"');
    const composed = render(
      <TicketCard aria-label="Receipt">
        <TicketCardContent>
          <TicketCardPayment>Card ending in 8237</TicketCardPayment>
        </TicketCardContent>
        <TicketCardStub>
          <TicketCardFooter>
            <a href="/issued-ticket">View issued ticket</a>
          </TicketCardFooter>
        </TicketCardStub>
      </TicketCard>,
    );
    expect(composed).toContain('href="/issued-ticket"');
    expect(composed).toContain('Card ending in 8237');
    expect(composed).not.toContain('role="button"');
  });

  test('loading buttons retain their label, disable submission, and expose busy state', () => {
    for (const Component of [Button, Button]) {
      const html = render(
        <Component loading name="save">
          Save changes
        </Component>,
      );
      expect(html).toContain('Save changes');
      expect(html).toContain('disabled=""');
      expect(html).toContain('aria-busy="true"');
      expect(html).toContain('type="button"');
    }
  });

  test('Slider preserves formatting, external form association and custom props', () => {
    const html = render(
      <LibrarySlider
        label="Theme"
        min={0}
        max={2}
        value={1}
        format={(value) => ['Light', 'System', 'Dark'][value]}
        name="theme"
        form="settings"
        data-consumer="kept"
        className="custom-root"
      />,
    );
    expect(html).toContain('aria-valuetext="System"');
    expect(html).toContain('form="settings"');
    expect(html).toContain('name="theme"');
    expect(html).toContain('value="1"');
    expect(html).toContain('data-consumer="kept"');
    expect(html).toContain('custom-root');
  });

  test("Slider uses the primitive's clamped value for input and accessible value", () => {
    for (const [value, expected] of [
      [-10, 10],
      [110, 90],
    ]) {
      const html = render(<LibrarySlider label="Bounded" min={10} max={90} value={value} />);
      expect(html).toContain(`value="${expected}"`);
    }
  });

  test('Slider renders named disabled native inputs at both boundaries', () => {
    for (const value of [10, 90]) {
      const html = render(
        <LibrarySlider
          label="Volume"
          min={10}
          max={90}
          defaultValue={value}
          name="volume"
          disabled
        />,
      );
      expect(html).toContain('Volume');
      expect(html).toContain('name="volume"');
      expect(html).toContain(`value="${value}"`);
      expect(html).toContain('disabled=""');
    }
  });

  test('wallet exposes all account names through native disclosure', () => {
    const html = render(
      <WalletCard>
        <WalletCardStack aria-label="Linked accounts">
          {['Everyday', 'Reserve', 'Travel'].map((name) => (
            <WalletCardAccount key={name}>
              <WalletCardAccountName>{name}</WalletCardAccountName>
            </WalletCardAccount>
          ))}
        </WalletCardStack>
        <WalletCardPocket>
          <WalletCardSummary>
            <WalletCardLabel>Total balance</WalletCardLabel>
            <WalletCardBalance>$120</WalletCardBalance>
          </WalletCardSummary>
          <WalletCardDisclosure open>
            <WalletCardTrigger />
            <WalletCardAccounts aria-label="Linked accounts">
              {['Everyday', 'Reserve', 'Travel'].map((name) => (
                <WalletCardAccountItem key={name}>{name}</WalletCardAccountItem>
              ))}
            </WalletCardAccounts>
          </WalletCardDisclosure>
        </WalletCardPocket>
      </WalletCard>,
    );
    expect(html).toContain('<details');
    expect(html).toContain('open=""');
    for (const name of ['Everyday', 'Reserve', 'Travel', '$120']) expect(html).toContain(name);
  });

  test('job card has a real application link and no invented link when unavailable', () => {
    expect(
      render(
        <Card aria-label="Designer at Studio">
          <CardContent>
            <CardTitle>Designer</CardTitle>
          </CardContent>
          <CardFooter>
            <a
              href="/apply"
              aria-label="Apply for Designer at Studio"
              className={cn(buttonVariants())}
            >
              Apply now
            </a>
          </CardFooter>
        </Card>,
      ),
    ).toContain('href="/apply"');
    expect(
      render(
        <Card>
          <CardContent>
            <CardTitle>Designer</CardTitle>
          </CardContent>
          <CardFooter>
            <Badge status="neutral">Applications closed</Badge>
          </CardFooter>
        </Card>,
      ),
    ).not.toContain('href=');
  });

  test('status badges render all statuses and appearances without an unsolicited live region', () => {
    for (const status of ['neutral', 'info', 'progress', 'warning', 'success', 'error']) {
      for (const variant of ['soft', 'outline', 'solid']) {
        const html = render(<Badge status={status} variant={variant} />);
        expect(html).toContain('data-slot="badge"');
        expect(html).not.toContain('role="status"');
        expect(html).not.toContain('aria-live=');
      }
    }
    expect(render(<Badge icon={null}>Custom</Badge>)).not.toContain('<svg');
  });

  test('file input forwards disabled state and acceptance rules to its native input', () => {
    const html = render(
      <FileInput disabled accept=".pdf" multiple>
        <FileInputTrigger>Browse</FileInputTrigger>
      </FileInput>,
    );
    expect(html).toContain('disabled=""');
    expect(html).toContain('accept=".pdf"');
    expect(html).toContain('multiple=""');
  });
});

// Appearance controls use native input/form contracts; these do not simulate browser events.
describe('appearance settings native contracts', () => {
  test('card example keeps caller form attributes intact', async () => {
    const { Card, CardHeader, CardHeaderText, CardTitle } = await import(
      '../src/components/library/card'
    );
    const html = render(
      <Card aria-labelledby="settings-title">
        <form id="settings" action="/preferences" method="post" className="contents">
          <CardHeader>
            <CardHeaderText>
              <CardTitle as="h2" id="settings-title">
                Preferences
              </CardTitle>
            </CardHeaderText>
          </CardHeader>
        </form>
      </Card>,
    );
    expect(html).toContain('<form');
    expect(html).toContain('action="/preferences"');
    expect(html).toContain('method="post"');
    expect(html).toContain('aria-labelledby="settings-title"');
    expect(html).toContain('<h2');
    expect(html).toContain('data-slot="card"');
    expect(html).not.toContain('role="dialog"');
  });
  test('theme choices retain native grouping, checked, required and external form association', async () => {
    const { ThemePreviewOption: Option } = await import(
      '../src/components/library/appearance-settings/examples/helper'
    );
    const html = render(
      <RadioGroup name="theme" defaultValue="light" required form="settings">
        <Option preview="light" label="Light" value="light" />
        <Option preview="dark" label="Dark" value="dark" />
      </RadioGroup>,
    );
    expect(html.match(/type="radio"/g)).toHaveLength(2);
    expect(html.match(/name="theme"/g)).toHaveLength(2);
    expect(html.match(/<input\b[^>]*\schecked=""/g)).toHaveLength(1);
    expect(html).toContain('required=""');
    expect(html).toContain('form="settings"');
    expect(html).toContain('Light');
    expect(html).toContain('Dark');
  });
  test('color choices have names independent of visual color, and preserve disabled state', async () => {
    const { AccentColorOption: Option } = await import(
      '../src/components/library/appearance-settings/examples/helper'
    );
    const html = render(
      <RadioGroup name="accent" defaultValue="violet">
        <Option color="#7650cc" label="Violet" value="violet" disabled />
      </RadioGroup>,
    );
    expect(html).toContain('aria-label="Violet"');
    expect(html).toContain('disabled=""');
    expect(html).toContain('value="violet"');
    expect(html).toMatch(/<input\b[^>]*\schecked=""/);
  });
  test('controlled radios expose the controlled value rather than preview artwork', async () => {
    const { ThemePreviewOption: Option } = await import(
      '../src/components/library/appearance-settings/examples/helper'
    );
    const renderOption = (value) =>
      render(
        <RadioGroup name="theme" value={value} readOnly>
          <Option preview="dark" label="Custom theme" value="custom" />
        </RadioGroup>,
      );
    expect(renderOption(null)).not.toMatch(/<input\b[^>]*\schecked=""/);
    expect(renderOption('custom')).toMatch(/<input\b[^>]*\schecked=""/);
  });
});

describe('notification inbox composition', () => {
  test('optional panel parts preserve native list and unread naming', async () => {
    const { NotificationInbox, NotificationInboxList, NotificationInboxItem } = await import(
      '../src/components/library/notification-inbox'
    );
    const html = render(
      <NotificationInbox aria-label="Activity">
        <NotificationInboxList aria-label="Inbox">
          <NotificationInboxItem unread unreadLabel="New update">
            Message
          </NotificationInboxItem>
          <NotificationInboxItem>Read message</NotificationInboxItem>
        </NotificationInboxList>
      </NotificationInbox>,
    );
    expect(html).toContain('<section');
    expect(html).toContain('<ul');
    expect(html.match(/<li\b/g)).toHaveLength(2);
    expect(html).toContain('New update');
    expect(html.match(/data-unread/g)).toHaveLength(1);
    expect(html).not.toContain('role="menu"');
  });
  test('tabs preserve controlled selection, disabled state and selected panel output', async () => {
    const {
      NotificationInboxTabs: Root,
      NotificationInboxTabList: List,
      NotificationInboxTab: Tab,
      NotificationInboxPanel: Panel,
    } = await import('../src/components/library/notification-inbox');
    const html = render(
      <Root value="archived">
        <List aria-label="Views">
          <Tab value="inbox">Inbox</Tab>
          <Tab value="archived">Archived</Tab>
          <Tab value="disabled" disabled>
            Unavailable
          </Tab>
        </List>
        <Panel value="inbox">Inbox content</Panel>
        <Panel value="archived">Archived content</Panel>
      </Root>,
    );
    expect(html).toContain('role="tablist"');
    expect(html).toContain('aria-selected="true"');
    // Base UI registers tab/panel ID associations after client mount; SSR cannot test them.
    expect(html).not.toContain('Inbox content');
    expect(html).toContain('role="tabpanel"');
    expect(html).toContain('Archived content');
    expect(html).toContain('disabled');
  });
});

test('notification list customizes its viewport independently of native ul attributes', async () => {
  const { NotificationInboxList, NotificationInboxItem } = await import(
    '../src/components/library/notification-inbox'
  );
  const html = render(
    <NotificationInboxList
      id="messages"
      aria-label="Messages"
      viewportProps={{ id: 'scroll-container', className: 'max-h-none', 'aria-busy': true }}
    >
      <NotificationInboxItem>Message</NotificationInboxItem>
    </NotificationInboxList>,
  );
  expect(html).toContain('id="scroll-container"');
  expect(html).toContain('aria-busy="true"');
  expect(html).toContain('<ul id="messages"');
  expect(html).toContain('aria-label="Messages"');
});

test('notification swipe actions start hidden and retain a named keyboard reveal control', async () => {
  const { NotificationInboxSwipe } = await import('../src/components/library/notification-inbox');
  const html = render(
    <NotificationInboxSwipe
      actionsLabel="Message actions"
      actions={<button type="button">Archive</button>}
    >
      <span>Message</span>
    </NotificationInboxSwipe>,
  );
  expect(html).toContain('aria-expanded="false"');
  expect(html).toContain('aria-controls=');
  expect(html).toContain('aria-label="Show message actions"');
  expect(html).toContain('inert=""');
  expect(html).toContain('aria-hidden="true"');
  expect(html).toContain('Message');
});

test('select popup treatment is inherited from its root without leaking to sibling roots', () => {
  const html = render(
    <>
      <Select popupStyle="joined">
        <SelectTrigger id="joined-trigger">Joined</SelectTrigger>
      </Select>
      <Select>
        <SelectTrigger id="floating-trigger">Floating</SelectTrigger>
      </Select>
    </>,
  );
  const buttons = html.match(/<button[^>]*>/g);
  expect(buttons[0]).toContain('rounded-b-none');
  expect(buttons[1]).not.toContain('rounded-b-none');
  expect(html).not.toContain('popupStyle=');
});

test('notification swipe is enabled by actions alone and omitted without actions', async () => {
  const { NotificationInboxItem } = await import('../src/components/library/notification-inbox');
  const regular = render(
    <ul>
      <NotificationInboxItem>Message</NotificationInboxItem>
    </ul>,
  );
  const swipe = render(
    <ul>
      <NotificationInboxItem swipeActions={<button type="button">Archive</button>}>
        Message
      </NotificationInboxItem>
    </ul>,
  );
  expect(regular).not.toContain('data-swipe-toggle');
  expect(swipe).toContain('data-swipe-toggle');
  expect(swipe).toContain('aria-expanded="false"');
});

describe('Dv illustration render contracts', () => {
  test('all scenes are decorative by default and accept accessible names and native props', async () => {
    const { illustrationRegistry } = await import(
      '../src/components/library/dv-illustrations/registry'
    );
    for (const Illustration of Object.values(illustrationRegistry)) {
      const decorative = render(<Illustration />);
      expect(decorative).toContain('aria-hidden="true"');
      expect(decorative).not.toContain('role="img"');
      const named = render(<Illustration label="Empty state" className="w-48" data-test="scene" />);
      expect(named).toContain('aria-label="Empty state"');
      expect(named).toContain('role="img"');
      expect(named).not.toContain('aria-hidden="true"');
      expect(named).toContain('w-48');
      expect(named).toContain('data-test="scene"');
    }
  });
  test('multiple scenes have independent gradient IDs and preserve local theme overrides', async () => {
    const { DvTray } = await import('../src/components/library/dv-illustrations');
    const html = render(
      <>
        <DvTray style={{ '--illustration-accent': 'var(--chart-2)' }} />
        <DvTray aria-labelledby="state-title" />
      </>,
    );
    const ids = [...html.matchAll(/<linearGradient id="([^"]+)"/g)].map((match) => match[1]);
    expect(ids.length).toBe(2);
    expect(new Set(ids).size).toBe(2);
    for (const id of ids) expect(html).toContain(`url(#${id})`);
    expect(html).toContain('--illustration-accent:var(--chart-2)');
    expect(html).toContain('aria-labelledby="state-title"');
  });
});

describe('tabs render contracts (not browser keyboard tests)', () => {
  test('all treatments preserve named tabs, disabled semantics and the selected panel', async () => {
    const { Tabs, TabsList, TabsTab, TabsPanel } = await import('../src/components/library/tabs');
    for (const variant of ['pill', 'connected', 'underline', 'outline', 'compact']) {
      const html = render(
        <Tabs value="files">
          <TabsList variant={variant} aria-label="Workspace sections">
            <TabsTab value="overview">Overview</TabsTab>
            <TabsTab value="files">Files</TabsTab>
            <TabsTab value="billing" disabled>
              Billing
            </TabsTab>
          </TabsList>
          <TabsPanel value="overview">Overview content</TabsPanel>
          <TabsPanel value="files">Files content</TabsPanel>
        </Tabs>,
      );
      expect(html).toContain('role="tablist"');
      expect(html).toContain('aria-label="Workspace sections"');
      expect(html).toContain('aria-selected="true"');
      expect(html).toContain('disabled');
      expect(html).toContain('Files content');
      expect(html).not.toContain('Overview content');
      expect(html).toContain('type="button"');
    }
  });
  test('optional parts and decorations are independent of selection and native props', async () => {
    const { Tabs, TabsList, TabsTab, TabsPanel } = await import('../src/components/library/tabs');
    const html = render(
      <Tabs defaultValue="one" orientation="vertical" id="settings-tabs">
        <TabsList aria-label="Settings" className={(state) => `consumer-${state.orientation}`}>
          <TabsTab value="one" className={(state) => (state.selected ? 'consumer-selected' : '')}>
            One
          </TabsTab>
          <TabsTab value="two" disabled>
            Two
          </TabsTab>
        </TabsList>
        <TabsPanel value="one" data-consumer="panel">
          Settings panel
        </TabsPanel>
      </Tabs>,
    );
    expect(html).toContain('id="settings-tabs"');
    expect(html).toContain('aria-orientation="vertical"');
    expect(html).toContain('consumer-vertical');
    expect(html).toContain('consumer-selected');
    expect(html).toContain('data-consumer="panel"');
    expect(html).not.toContain('slidingHighlight=');
  });
});

test('tabs viewport preserves native props, keeps animation optional, and does not own selection', async () => {
  const { Tabs, TabsList, TabsTab, TabsViewport, TabsPanel } = await import(
    '../src/components/library/tabs'
  );
  for (const slide of [false, true]) {
    const html = render(
      <Tabs value="two">
        <TabsList aria-label="Example sections">
          <TabsTab value="one">One</TabsTab>
          <TabsTab value="two">Two</TabsTab>
        </TabsList>
        <TabsViewport
          slide={slide}
          id="panel-viewport"
          aria-label="Section content"
          className="consumer-viewport"
        >
          <TabsPanel value="one">First panel</TabsPanel>
          <TabsPanel value="two">Second panel</TabsPanel>
        </TabsViewport>
      </Tabs>,
    );
    expect(html).toContain('id="panel-viewport"');
    expect(html).toContain('aria-label="Section content"');
    expect(html).toContain('consumer-viewport');
    expect(html).toContain('Second panel');
    expect(html).not.toContain('First panel');
    expect(html).not.toMatch(/\sslide=/);
  }
});

describe('team access composition contracts', () => {
  test('native form, named groups and member lists compose without a provider', async () => {
    const { Card, CardContent, CardHeader, CardHeaderText, CardTitle } = await import(
      '../src/components/library/card'
    );
    const html = render(
      <Card aria-labelledby="team-title">
        <CardHeader>
          <CardHeaderText>
            <CardTitle as="h2" id="team-title">
              Team
            </CardTitle>
          </CardHeaderText>
        </CardHeader>
        <CardContent className="space-y-6">
          <form
            className="grid min-w-0 grid-cols-1 items-end gap-2 md:grid-cols-[minmax(0,1fr)_auto_auto] [&>button]:w-full"
            action="/invite"
            method="post"
          >
            <input type="email" name="email" required />
            <button type="submit">Invite</button>
          </form>
          <section className="min-w-0 space-y-2" aria-labelledby="members-title">
            <h3 id="members-title" className="m-0 pb-3 text-sm font-medium">
              Members
            </h3>
            <ul className="m-0 list-none space-y-1 p-0" aria-label="Members">
              <li>
                <div className="flex min-w-0 flex-wrap items-center gap-3 p-2">
                  <div className="min-w-0 flex-1 basis-32 space-y-1">
                    <p className="m-0 text-sm font-medium">Alex</p>
                    <p className="m-0 text-xs text-muted-foreground">alex@example.com</p>
                  </div>
                  <button type="button" disabled>
                    Manage Alex
                  </button>
                </div>
              </li>
            </ul>
          </section>
        </CardContent>
      </Card>,
    );
    expect(html).toContain('aria-labelledby="team-title"');
    expect(html).toContain('action="/invite"');
    expect(html).toContain('method="post"');
    expect(html).toContain('name="email"');
    expect(html).toContain('aria-labelledby="members-title"');
    expect(html).toContain('<ul');
    expect(html).toContain('<li');
    expect(html).toContain('alex@example.com');
    expect(html).toContain('disabled');
    expect(html).not.toContain('role="listbox"');
    expect(html).not.toContain('slidingHighlight=');
  });
});

describe('field input native and label contracts', () => {
  test('preserves native form attributes without forcing validation or autocomplete', async () => {
    const { Input } = await import('../src/components/library/input');
    const htmlWithSize = render(
      <Input
        name="email"
        type="email"
        form="invite-form"
        autoComplete="email"
        defaultValue="alex@example.com"
        required
        size="md"
      />,
    );
    expect(htmlWithSize).toContain('name="email"');
    expect(htmlWithSize).toContain('type="email"');
    expect(htmlWithSize).toContain('form="invite-form"');
    expect(htmlWithSize).toContain('autoComplete="email"');
    expect(htmlWithSize).toContain('value="alex@example.com"');
    expect(htmlWithSize).toContain('required');
    const optional = render(<Input aria-label="Optional" />);
    expect(optional).not.toContain('required');
    expect(optional).not.toContain('autoComplete="off"');
  });
  test('composed labels retain distinct associations and descriptions retain caller ids', async () => {
    const { Input } = await import('../src/components/library/input');
    const { Label } = await import('../src/components/library/label');
    const html = render(
      <>
        <Label htmlFor="first-name">Name</Label>
        <Input id="first-name" description="First helper" aria-describedby="external-help" />
        <Label htmlFor="second-name">Name</Label>
        <Input id="second-name" description="Second helper" />
      </>,
    );
    for (const id of ['first-name', 'second-name']) {
      expect(html).toContain(`for="${id}"`);
      expect(html).toContain(`id="${id}"`);
    }
    expect(html).toContain('aria-describedby="external-help"');
  });
  test('composed wave labels preserve accessible text and native input props', async () => {
    const { Input } = await import('../src/components/library/input');
    const { Label } = await import('../src/components/library/label');
    const html = render(
      <>
        <Label htmlFor="team" variant="wave">
          Team 👩‍💻
        </Label>
        <Input id="team" value="Studio" readOnly />
      </>,
    );
    expect(html).toContain('for="team"');
    expect(html).toContain('id="team"');
    expect(html).toContain('class="sr-only">Team 👩‍💻</span>');
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain('readOnly');
    expect(html).not.toContain('waveDelay=');
  });
  test('all surfaces preserve disabled, invalid, custom names and input versus container props', async () => {
    const { Input } = await import('../src/components/library/input');
    for (const variant of ['filled', 'outline', 'ghost', 'underline']) {
      const html = render(
        <Input
          variant={variant}
          disabled
          aria-invalid="true"
          aria-label="Search projects"
          name="query"
        />,
      );
      expect(html).toContain('aria-label="Search projects"');
      expect(html).toContain('aria-invalid="true"');
      expect(html).toContain('disabled');
      expect(html).toContain('name="query"');
      expect(html).not.toMatch(/\svariant=/);
    }
  });
});

describe('energy slider compound contracts', () => {
  test('maps indices to named steps and preserves native form fields', async () => {
    const {
      EnergySlider,
      EnergySliderLabel,
      EnergySliderValue,
      EnergySliderControl,
      EnergySliderTrack,
      EnergySliderThumb,
    } = await import('../src/components/library/energy-slider');
    const html = render(
      <EnergySlider
        steps={[{ label: 'Eco' }, { label: 'Normal' }, { label: 'Turbo' }]}
        defaultValue={1}
        name="power"
        form="render-form"
      >
        <EnergySliderLabel>Render power</EnergySliderLabel>
        <EnergySliderValue />
        <EnergySliderControl>
          <EnergySliderTrack>
            <EnergySliderThumb aria-describedby="power-help" />
          </EnergySliderTrack>
        </EnergySliderControl>
      </EnergySlider>,
    );
    expect(html).toContain('Normal');
    expect(html).toContain('name="power"');
    expect(html).toContain('form="render-form"');
    expect(html).toContain('aria-valuetext="Normal"');
    expect(html).toContain('aria-describedby="power-help"');
    expect(html).toContain('min="0"');
    expect(html).toContain('max="2"');
    expect(html).toContain('step="1"');
  });
  test('disabled endpoints and custom value formatting remain consumer-owned', async () => {
    const {
      EnergySlider,
      EnergySliderLabel,
      EnergySliderValue,
      EnergySliderControl,
      EnergySliderTrack,
      EnergySliderThumb,
    } = await import('../src/components/library/energy-slider');
    const html = render(
      <EnergySlider
        steps={[{ label: 'Low' }, { label: 'High', color: 'var(--chart-2)' }]}
        value={1}
        disabled
      >
        <EnergySliderLabel>Quality</EnergySliderLabel>
        <EnergySliderValue>{({ value }) => `Tier ${Number(value) + 1}`}</EnergySliderValue>
        <EnergySliderControl>
          <EnergySliderTrack>
            <EnergySliderThumb />
          </EnergySliderTrack>
        </EnergySliderControl>
      </EnergySlider>,
    );
    expect(html).toContain('Tier 2');
    expect(html).toContain('disabled');
    expect(html).toContain('aria-valuetext="High"');
    expect(html).toContain('--energy-color:var(--chart-2)');
  });
  test('rejects incomplete scales with a useful error', async () => {
    const { EnergySlider } = await import('../src/components/library/energy-slider');
    expect(() => render(<EnergySlider steps={[{ label: 'Only' }]} />)).toThrow(
      'at least two steps',
    );
  });
});

describe('date picker composition contracts', () => {
  test('trigger keeps accessible names, native disabled semantics and popup association', async () => {
    const { DatePicker, DatePickerTrigger } = await import('../src/components/library/date-picker');
    const html = render(
      <DatePicker>
        <DatePickerTrigger disabled aria-label="Choose delivery date">
          Choose date
        </DatePickerTrigger>
      </DatePicker>,
    );
    expect(html).toContain('aria-label="Choose delivery date"');
    expect(html).toContain('disabled');
    expect(html).toContain('type="button"');
    expect(html).toContain('aria-haspopup="dialog"');
  });
  test('calendar preserves selected, disabled and localized day semantics', async () => {
    const { DatePicker, DatePickerContent, DatePickerTrigger } = await import(
      '../src/components/library/date-picker'
    );
    const html = render(
      <DatePicker defaultOpen defaultValue="2026-11-10" min="2026-11-05" locale="en-US">
        <DatePickerTrigger />
        <DatePickerContent />
      </DatePicker>,
    );
    expect(html).toContain('data-selected=""');
    expect(html).toContain('data-disabled=""');
    expect(html).toContain('November 2026');
    expect(html).toContain('aria-label=');
  });

  test('range exposes its endpoints and submits both dates as ISO values', async () => {
    const { DatePicker, DatePickerContent, DatePickerTrigger } = await import(
      '../src/components/library/date-picker'
    );
    const html = render(
      <DatePicker
        mode="range"
        defaultOpen
        defaultValue={['2026-11-10', '2026-11-14']}
        startName="start"
        endName="end"
      >
        <DatePickerTrigger />
        <DatePickerContent />
      </DatePicker>,
    );
    expect(html).toContain('data-range-start=""');
    expect(html).toContain('data-range-end=""');
    expect(html).toContain('data-range-middle=""');
    expect(html).toMatch(/name="start"[^>]*value="2026-11-10"/);
    expect(html).toMatch(/name="end"[^>]*value="2026-11-14"/);
  });
});

test('separator preserves semantic orientation, decorative defaults and native attributes', async () => {
  const { Separator } = await import('../src/components/library/separator');
  const decorative = render(<Separator data-testid="rule" />);
  expect(decorative).toContain('role="none"');
  expect(decorative).not.toContain('aria-orientation');
  expect(decorative).toContain('data-testid="rule"');
  const meaningful = render(
    <Separator orientation="vertical" decorative={false} aria-label="Section boundary" />,
  );
  expect(meaningful).toContain('role="separator"');
  expect(meaningful).toContain('aria-orientation="vertical"');
  expect(meaningful).toContain('aria-label="Section boundary"');
});

describe('timeline composition contracts', () => {
  test('keeps chronological list semantics and works without optional surface regions', async () => {
    const { Timeline, TimelineItem, TimelineContent, TimelineTime } = await import(
      '../src/components/library/timeline'
    );
    const html = render(
      <Timeline aria-label="Audit history">
        <TimelineItem>
          <TimelineContent>
            First event<TimelineTime dateTime="2026-11-01">November 1</TimelineTime>
          </TimelineContent>
        </TimelineItem>
        <TimelineItem>
          <TimelineContent>Second event</TimelineContent>
        </TimelineItem>
      </Timeline>,
    );
    expect(html).toContain('role="list"');
    expect(html.match(/role="listitem"/g)).toHaveLength(2);
    expect(html.indexOf('First event')).toBeLessThan(html.indexOf('Second event'));
    expect(html).toMatch(/datetime="2026-11-01"/i);
    expect(html.match(/tabindex="0"/g)).toHaveLength(1);
    expect(html).toContain('tabindex="-1"');
    expect(html).not.toContain('role="menu"');
  });
  test('only the current event is announced as current and decorative markers stay hidden', async () => {
    const { Timeline, TimelineItem, TimelineConnector, TimelineMarker, TimelineContent } =
      await import('../src/components/library/timeline');
    const html = render(
      <Timeline>
        {['current', 'complete', 'upcoming'].map((state) => (
          <TimelineItem key={state} status={state}>
            <TimelineConnector />
            <TimelineMarker />
            <TimelineContent>{state}</TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>,
    );
    expect(html.match(/aria-current="step"/g)).toHaveLength(1);
    expect(html.match(/aria-hidden="true"/g)).toHaveLength(6);
    expect(html).toContain('upcoming');
    expect(html).toContain('complete');
  });
  test('forwards native surface props and keeps arbitrary actions and disclosures usable', async () => {
    const { Timeline, TimelineItem, TimelineConnector, TimelineContent } = await import(
      '../src/components/library/timeline'
    );
    const html = render(
      <Timeline aria-labelledby="activity-title" dir="rtl" data-testid="activity">
        <TimelineItem variant="card">
          <TimelineConnector />
          <TimelineContent>
            <details open>
              <summary>Details</summary>
              <a href="/report">Open report</a>
            </details>
            <button type="button" disabled>
              Load more
            </button>
          </TimelineContent>
        </TimelineItem>
      </Timeline>,
    );
    expect(html).toContain('aria-labelledby="activity-title"');
    expect(html).toContain('dir="rtl"');
    expect(html).toContain('href="/report"');
    expect(html).toContain('<details open');
    expect(html).toContain('disabled');
    expect(html).toContain('data-testid="activity"');
  });
});

test('timeline branches keep related items nested under their parent with native disclosure props', async () => {
  const {
    Timeline,
    TimelineItem,
    TimelineConnector,
    TimelineContent,
    TimelineBranch,
    TimelineBranchTrigger,
  } = await import('../src/components/library/timeline');
  const html = render(
    <Timeline>
      <TimelineItem variant="card">
        <TimelineConnector />
        <TimelineContent>Parent update</TimelineContent>
        <TimelineBranch open id="related-events">
          <TimelineBranchTrigger>Show 2 updates</TimelineBranchTrigger>
          <Timeline aria-label="Related updates">
            <TimelineItem>
              <TimelineContent>Child one</TimelineContent>
            </TimelineItem>
            <TimelineItem status="complete">
              <TimelineConnector />
              <TimelineContent>Child two</TimelineContent>
            </TimelineItem>
          </Timeline>
        </TimelineBranch>
      </TimelineItem>
      <TimelineItem>
        <TimelineContent>Next independent event</TimelineContent>
      </TimelineItem>
    </Timeline>,
  );
  expect(html).toContain('<details open');
  expect(html).toContain('id="related-events"');
  expect(html.match(/<summary\b/g)).toHaveLength(1);
  expect(html.match(/role="list"/g)).toHaveLength(2);
  expect(html.match(/role="listitem"/g)).toHaveLength(4);
  expect(html.indexOf('Parent update')).toBeLessThan(html.indexOf('<details'));
  expect(html.indexOf('Child two')).toBeLessThan(html.indexOf('</details>'));
  expect(html.indexOf('</details>')).toBeLessThan(html.indexOf('Next independent event'));
  expect(html).not.toContain('role="button"');
});

test('timeline density stays consumer-owned via className and style without replacing native refs or semantics', async () => {
  const { Timeline, TimelineItem, TimelineContent, TimelineBranch, TimelineBranchTrigger } =
    await import('../src/components/library/timeline');
  const html = render(
    <Timeline aria-label="Compact history" className="gap-4" style={{ '--timeline-gap': '1rem' }}>
      <TimelineItem>
        <TimelineContent>Parent</TimelineContent>
        <TimelineBranch>
          <TimelineBranchTrigger>Related event</TimelineBranchTrigger>
          <Timeline>
            <TimelineItem>
              <TimelineContent>Child</TimelineContent>
            </TimelineItem>
          </Timeline>
        </TimelineBranch>
      </TimelineItem>
    </Timeline>,
  );
  expect(html).toContain('class="');
  expect(html).toContain('--timeline-gap:1rem');
  expect(html).not.toMatch(/\ssize="sm"/);
  expect(html).toContain('--timeline-gap:1rem');
  expect(html).toContain('aria-label="Compact history"');
  expect(html.match(/role="list"/g)).toHaveLength(2);
  expect(html.match(/<summary\b/g)).toHaveLength(1);
});

test('timeline examples distinguish busy skeletons, empty content, files and a real retry button', async () => {
  const { TimelineLoadingDemo } = await import(
    '../src/components/library/timeline/examples/loading-demo'
  );
  const { TimelineEmptyDemo } = await import(
    '../src/components/library/timeline/examples/empty-demo'
  );
  const { TimelineRetryDemo } = await import(
    '../src/components/library/timeline/examples/retry-demo'
  );
  expect(render(<TimelineLoadingDemo />)).toContain('aria-busy="true"');
  const empty = render(<TimelineEmptyDemo />);
  expect(empty).toContain('Nothing to catch up on');
  expect(empty).not.toContain('role="list"');
  const retry = render(<TimelineRetryDemo />);
  expect(retry).toContain('Try again');
  expect(retry).toContain('aria-live="polite"');
  expect(retry).toContain('<button');
});

test('timeline connector and marker variants stay local and preserve native state semantics', async () => {
  const {
    Timeline,
    TimelineItem,
    TimelineConnector,
    TimelineMarker,
    TimelineContent,
    TimelineBranch,
    TimelineBranchTrigger,
  } = await import('../src/components/library/timeline');
  const html = render(
    <Timeline connectorStyle="dashed" aria-label="Planned work">
      <TimelineItem status="current">
        <TimelineConnector />
        <TimelineMarker variant="outline" />
        <TimelineContent>Current event</TimelineContent>
        <TimelineBranch>
          <TimelineBranchTrigger>Related event</TimelineBranchTrigger>
          <Timeline>
            <TimelineItem>
              <TimelineMarker variant="plain" />
              <TimelineContent>Related update</TimelineContent>
            </TimelineItem>
          </Timeline>
        </TimelineBranch>
      </TimelineItem>
      <TimelineItem>
        <TimelineMarker />
        <TimelineContent>Next event</TimelineContent>
      </TimelineItem>
    </Timeline>,
  );
  expect(html.match(/data-connector="dashed"/g)).toHaveLength(1);
  expect(html.match(/data-connector="solid"/g)).toHaveLength(1);
  expect(html).toContain('data-variant="outline"');
  expect(html).toContain('data-variant="plain"');
  expect(html).toContain('data-variant="soft"');
  expect(html).toContain('aria-current="step"');
  expect(html.match(/aria-hidden="true"/g).length).toBeGreaterThanOrEqual(3);
  expect(html).not.toMatch(/\sconnector="/);
  expect(html).not.toMatch(/\svariant="/);
});

describe('audio player media and composition contracts', () => {
  test('formats finite media time and handles unknown or invalid durations', async () => {
    const { formatAudioTime } = await import('../src/components/library/audio-player');
    expect(formatAudioTime(0)).toBe('0:00');
    expect(formatAudioTime(65.9)).toBe('1:05');
    expect(formatAudioTime(3605)).toBe('1:00:05');
    for (const value of [NaN, Infinity, -1]) expect(formatAudioTime(value)).toBe('—:—');
  });
  test('owns a native audio element, preserves media attributes and labels each control', async () => {
    const {
      AudioPlayer,
      AudioPlayerPlay,
      AudioPlayerSeek,
      AudioPlayerVolume,
      AudioPlayerMute,
      AudioPlayerSpeed,
      AudioPlayerTime,
      AudioPlayerStatus,
    } = await import('../src/components/library/audio-player');
    const html = render(
      <AudioPlayer
        src="/sample.wav"
        aria-label="Sample track"
        audioProps={{ preload: 'none', loop: true, crossOrigin: 'anonymous' }}
      >
        <AudioPlayerPlay />
        <AudioPlayerSeek />
        <AudioPlayerTime mode="duration" />
        <AudioPlayerMute />
        <AudioPlayerVolume />
        <AudioPlayerSpeed />
        <AudioPlayerStatus />
      </AudioPlayer>,
    );
    expect(html).toContain('<audio');
    expect(html).toContain('src="/sample.wav"');
    expect(html).toContain('preload="none"');
    expect(html).toMatch(/crossorigin="anonymous"/i);
    expect(html).toContain('aria-label="Sample track"');
    expect(html).toContain('aria-label="Play audio"');
    expect(html).toContain('aria-label="Playback position"');
    expect(html).toContain('aria-label="Volume"');
    expect(html).toContain('aria-label="Mute audio"');
    expect(html).toContain('Playback speed: 1 times');
    expect(html).toContain('—:—');
    expect(html).toContain('role="status"');
    expect(html).not.toContain('autoplay');
  });
  test('missing sources disable transport and optional parts can be omitted independently', async () => {
    const { AudioPlayer, AudioPlayerPlay, AudioPlayerSkip, AudioPlayerSeek } = await import(
      '../src/components/library/audio-player'
    );
    const html = render(
      <AudioPlayer src="" aria-label="Empty player">
        <AudioPlayerPlay />
        <AudioPlayerSkip seconds={-15} />
        <AudioPlayerSeek />
      </AudioPlayer>,
    );
    expect(html).toContain('Back 15 seconds');
    expect(html).toContain('disabled');
    expect(html).not.toContain('src=""');
    expect(html).not.toContain('audio-player-header');
    expect(html).not.toContain('audio-player-status');
  });
  test('parts require their media owner instead of silently sharing another player', async () => {
    const { AudioPlayerPlay } = await import('../src/components/library/audio-player');
    expect(() => render(<AudioPlayerPlay />)).toThrow('inside AudioPlayer');
  });
  test('audio demos point to an MP3 and allow cross-origin audio analysis', async () => {
    const { AudioPlayerRecordDemo } = await import(
      '../src/components/library/audio-player/examples/record-demo'
    );
    const { AudioVisualizerDemo } = await import(
      '../src/components/library/audio-visualizer/examples/demo'
    );
    expect(render(<AudioPlayerRecordDemo />)).toMatch(/<audio[^>]+src="https:\/\/[^"]+\.mp3"/);
    const visualizer = render(<AudioVisualizerDemo />);
    expect(visualizer).toMatch(/<audio[^>]+src="https:\/\/[^"]+\.mp3"/);
    expect(visualizer).toContain('crossorigin="anonymous"');
  });
});

describe('audio player extensibility contracts', () => {
  test('unstyled UI preserves native controls and media options without imposing a card', async () => {
    const { AudioPlayer } = await import('../src/components/library/audio-player');
    const html = render(
      <AudioPlayer
        unstyled
        src="/native.wav"
        className="custom-player"
        aria-label="Native audio"
        audioProps={{ controls: true, preload: 'none' }}
      >
        <span>Custom interface</span>
      </AudioPlayer>,
    );
    expect(html).toContain('class="custom-player"');
    expect(html).toMatch(/<audio[^>]*controls/);
    expect(html).not.toContain('bg-card');
    expect(html).toContain('Custom interface');
    expect(html).not.toMatch(/\sunstyled=/);
  });
  test('public hooks isolate each root and expose normalized initial settings', async () => {
    const { AudioPlayer } = await import('../src/components/library/audio-player');
    const html = render(
      <>
        <AudioPlayer
          src="/first.wav"
          defaultVolume={0.35}
          defaultPlaybackRate={1.25}
          audioProps={{ loop: true }}
        >
          <Snapshot />
        </AudioPlayer>
        <AudioPlayer src="/second.wav" defaultVolume={-1} defaultPlaybackRate={99}>
          <Snapshot />
        </AudioPlayer>
        <AudioPlayer src="/third.wav" defaultVolume={NaN} defaultPlaybackRate={Infinity}>
          <Snapshot />
        </AudioPlayer>
      </>,
    );
    expect(html).toContain('/first.wav|0.35|1.25|true|0|0');
    expect(html).toContain('/second.wav|0|4|false|0|0');
    expect(html).toContain('/third.wav|1|1|false|0|0');
    expect(() => render(<Snapshot />)).toThrow('inside AudioPlayer');
  });
  test('repeat, restart and download retain explicit native control semantics', async () => {
    const { AudioPlayer, AudioPlayerRepeat, AudioPlayerRestart, AudioPlayerDownload } =
      await import('../src/components/library/audio-player');
    const html = render(
      <AudioPlayer src="/track.wav" audioProps={{ loop: true }}>
        <AudioPlayerRepeat />
        <AudioPlayerRestart />
        <AudioPlayerDownload download="track.wav">Save track</AudioPlayerDownload>
      </AudioPlayer>,
    );
    expect(html).toContain('aria-label="Repeat audio"');
    expect(html).toContain('aria-pressed="true"');
    expect(html).toContain('aria-label="Restart audio"');
    expect(html).toContain('href="/track.wav"');
    expect(html).toContain('download="track.wav"');
    expect(html).toContain('Save track');
  });
  test('custom seek children replace the stock slider UI and keep the UI SDK input contract', async () => {
    const { AudioPlayer, AudioPlayerSeek } = await import('../src/components/library/audio-player');
    const { SliderControl, SliderIndicator, SliderThumb, SliderTrack } = await import(
      '@ui-sdk/react/slider'
    );
    const html = render(
      <AudioPlayer src="/track.wav">
        <AudioPlayerSeek>
          <SliderControl>
            <SliderTrack>
              <SliderIndicator />
            </SliderTrack>
            <SliderThumb aria-label="Custom playback position" />
          </SliderControl>
        </AudioPlayerSeek>
      </AudioPlayer>,
    );
    expect(html).toContain('Custom playback position');
    expect(html).toContain('type="range"');
    expect(html).not.toContain('data-slot="audio-player-slider-control"');
  });
  test('progress hooks require the owning player even without other parts', async () => {
    expect(() => render(<Progress />)).toThrow('inside AudioPlayer');
  });
});

function Snapshot() {
  const audio = useAudioPlayer();
  const progress = useAudioPlayerProgress();
  return (
    <output>{`${audio.src}|${audio.volume}|${audio.rate}|${audio.loop}|${progress.time}|${progress.buffered.length}`}</output>
  );
}
function Progress() {
  return <span>{useAudioPlayerProgress().time}</span>;
}

describe('audio wave presentation contracts', () => {
  test('wave variant preserves accessible slider input without decoding', async () => {
    const { AudioPlayer, AudioPlayerSeek } = await import('../src/components/library/audio-player');
    const html = render(
      <AudioPlayer src="/audio.wav">
        <AudioPlayerSeek variant="wave" aria-label="Seek recording" />
      </AudioPlayer>,
    );
    expect(html).toContain('data-slot="slider"');
    expect(html).toContain('data-variant="wave"');
    expect(html).toContain('aria-label="Seek recording"');
    expect(html).toContain('type="range"');
    expect(html).toContain('<clipPath');
  });
  test('decorative visualizer starts paused and is hidden from assistive technology', async () => {
    const { AudioPlayer, AudioPlayerVisualizer } = await import(
      '../src/components/library/audio-player'
    );
    const html = render(
      <AudioPlayer src="/audio.wav">
        <AudioPlayerVisualizer />
      </AudioPlayer>,
    );
    expect(html).not.toContain('reactive=');
    expect(html).toContain('@keyframes audio-wave');
    expect(html).toContain('animation-play-state:paused');
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain('motion-reduce:animate-none');
  });
});

describe('recording peak analysis', () => {
  test('retains channel transients without phase cancellation', async () => {
    const { createAudioPeaks } = await import('../src/components/library/audio-player');
    const channels = [new Float32Array([0, -0.8, 0.2, 0]), new Float32Array([0, 0.8, 0, -1])];
    const peaks = createAudioPeaks(
      { length: 4, numberOfChannels: 2, getChannelData: (index) => channels[index] },
      2,
    );
    expect(peaks[0]).toBeCloseTo(0.8);
    expect(peaks[1]).toBe(1);
    expect(
      createAudioPeaks(
        { length: 2, numberOfChannels: 1, getChannelData: () => new Float32Array(2) },
        2,
      ),
    ).toEqual([0, 0]);
  });
  test('supplied peaks render both variants and loading never fabricates a shape', async () => {
    const { AudioPlayer, AudioPlayerSeek } = await import('../src/components/library/audio-player');
    for (const variant of ['wave', 'wave-filled']) {
      const html = render(
        <AudioPlayer src="/audio.wav">
          <AudioPlayerSeek variant={variant} peaks={[0, 0.3, 1, 0.2]} />
        </AudioPlayer>,
      );
      expect(html).toContain('data-analysis="ready"');
      expect(html).not.toContain('Preparing waveform');
    }
    const html = render(
      <AudioPlayer src="/audio.wav">
        <AudioPlayerSeek variant="wave" />
      </AudioPlayer>,
    );
    expect(html).toContain('Preparing waveform');
    expect(html).toContain('data-analysis="loading"');
  });
});

describe('audio transcript contracts', () => {
  test('marks the active cue and retains readable semantic content while paused', async () => {
    const { AudioPlayer, AudioPlayerTranscript, AudioPlayerTranscriptCue, AudioPlayerCaptions } =
      await import('../src/components/library/audio-player');
    const html = render(
      <AudioPlayer src="/audio.wav">
        <AudioPlayerTranscript>
          <AudioPlayerTranscriptCue start={0} end={5}>
            Opening words
          </AudioPlayerTranscriptCue>
          <AudioPlayerTranscriptCue start={5} end={10}>
            Next phrase
          </AudioPlayerTranscriptCue>
        </AudioPlayerTranscript>
        <AudioPlayerCaptions cues={[{ start: 0, end: 5, text: 'Opening caption' }]} />
      </AudioPlayer>,
    );
    expect(html).toContain('<ol');
    expect(html.match(/aria-current="time"/g)).toHaveLength(1);
    expect(html).toContain('Opening words');
    expect(html).toContain('Next phrase');
    expect(html).toContain('Opening caption');
    expect(html).toContain('aria-live="off"');
  });
  test('invalid cues never become current and captions clear in gaps', async () => {
    const { AudioPlayer, AudioPlayerTranscript, AudioPlayerTranscriptCue, AudioPlayerCaptions } =
      await import('../src/components/library/audio-player');
    const html = render(
      <AudioPlayer src="/audio.wav">
        <AudioPlayerTranscript>
          <AudioPlayerTranscriptCue start={-1} end={2}>
            Invalid cue
          </AudioPlayerTranscriptCue>
        </AudioPlayerTranscript>
        <AudioPlayerCaptions cues={[{ start: 5, end: 10, text: 'Later words' }]} />
      </AudioPlayer>,
    );
    expect(html).not.toContain('aria-current="time"');
    expect(html).not.toContain('Later words');
    expect(html).toContain('disabled');
  });
});

test('cue-only captions ignore blank/invalid entries and never interpret lyric markup', async () => {
  const { AudioPlayer, AudioPlayerCaptions, AudioPlayerTranscript, AudioPlayerTranscriptCue } =
    await import('../src/components/library/audio-player');
  const html = render(
    <AudioPlayer src="/audio.wav">
      <AudioPlayerCaptions
        cues={[
          { start: 0, end: Infinity, text: 'Invalid' },
          { start: 0, end: 5, text: '   ' },
          { start: 0, end: 5, text: '<b>हिंदी गीत</b>' },
          { start: 0, end: 4, text: 'Overlapping later cue' },
        ]}
      />
      <AudioPlayerTranscript>
        <AudioPlayerTranscriptCue start={0} end={5} type="submit">
          हिंदी गीत
        </AudioPlayerTranscriptCue>
      </AudioPlayerTranscript>
    </AudioPlayer>,
  );
  expect(html).toContain('&lt;b&gt;हिंदी गीत&lt;/b&gt;');
  expect(html).not.toContain('Overlapping later cue');
  expect(html).not.toContain('type="submit"');
  expect(html).toContain('dir="auto"');
});

describe('audio queue controls', () => {
  test('queue composition retains current-track semantics and native action names', async () => {
    const {
      AudioPlayerQueue,
      AudioPlayerQueueItem,
      AudioPlayerQueueSelect,
      AudioPlayerQueueMove,
      AudioPlayerQueueRemove,
      AudioPlayerPrevious,
      AudioPlayerNext,
      AudioPlayerShuffle,
    } = await import('../src/components/library/audio-player');
    const html = render(
      <>
        <AudioPlayerQueue>
          <AudioPlayerQueueItem current>
            <AudioPlayerQueueSelect>Current song</AudioPlayerQueueSelect>
            <AudioPlayerQueueMove direction="up" disabled />
            <AudioPlayerQueueMove direction="down" />
            <AudioPlayerQueueRemove aria-label="Remove current song" />
          </AudioPlayerQueueItem>
        </AudioPlayerQueue>
        <AudioPlayerPrevious disabled />
        <AudioPlayerNext />
        <AudioPlayerShuffle active />
      </>,
    );
    expect(html).toContain('aria-current="true"');
    expect(html).toContain('Move track up');
    expect(html).toContain('Move track down');
    expect(html).toContain('Remove current song');
    expect(html).toContain('Previous track');
    expect(html).toContain('Next track');
    expect(html).toContain('aria-pressed="true"');
    expect(html).not.toContain('direction=');
  });
  test('optional media session renders no markup on the server', async () => {
    const { AudioPlayer, AudioPlayerMediaSession } = await import(
      '../src/components/library/audio-player'
    );
    const baseline = render(<AudioPlayer src="/audio.mp3" />);
    const withSession = render(
      <AudioPlayer src="/audio.mp3">
        <AudioPlayerMediaSession
          title="Track"
          artwork={[{ src: '/cover.png', sizes: '512x512', type: 'image/png' }]}
        />
      </AudioPlayer>,
    );
    expect(withSession).toBe(baseline);
  });
});

describe('audio sleep and segment controls', () => {
  test('sleep control is off by default and adds no timer state to server markup', async () => {
    const { AudioPlayer, AudioPlayerSleepTimer } = await import(
      '../src/components/library/audio-player'
    );
    const html = render(
      <AudioPlayer src="/audio.mp3">
        <AudioPlayerSleepTimer minutes={[1, 5, NaN, -1]} />
      </AudioPlayer>,
    );
    expect(html).toContain('Sleep timer: off');
    expect(html).not.toContain('minutes=');
  });
  test('segment control exposes controlled pressed state and rejects invalid bounds', async () => {
    const { AudioPlayer, AudioPlayerLoopSegment } = await import(
      '../src/components/library/audio-player'
    );
    const html = render(
      <AudioPlayer src="/audio.mp3">
        <AudioPlayerLoopSegment start={5} end={2} active={false} onActiveChange={() => {}} />
      </AudioPlayer>,
    );
    expect(html).toContain('aria-pressed="false"');
    expect(html).toContain('disabled');
    expect(html).not.toContain('onActiveChange');
    expect(html).toContain('Loop segment from 0:05 to 0:02');
  });
});

test('audio status distinguishes readiness, playback, pause, stop and transient states', async () => {
  const { getAudioPlayerStatus } = await import('../src/components/library/audio-player');
  const base = {
    error: '',
    pending: false,
    loading: false,
    buffering: false,
    seeking: false,
    ended: false,
    playing: false,
    stopped: false,
    hasPlayed: false,
    canSeek: false,
  };
  expect(getAudioPlayerStatus(base, '')).toBe('empty');
  expect(getAudioPlayerStatus(base, '/audio.mp3')).toBe('idle');
  for (const [patch, expected] of [
    [{ canSeek: true }, 'ready'],
    [{ loading: true }, 'loading'],
    [{ pending: true }, 'starting'],
    [{ playing: true, hasPlayed: true }, 'playing'],
    [{ hasPlayed: true }, 'paused'],
    [{ stopped: true, hasPlayed: true }, 'stopped'],
    [{ ended: true, hasPlayed: true }, 'ended'],
    [{ buffering: true, playing: true }, 'buffering'],
    [{ seeking: true, playing: true }, 'seeking'],
    [{ error: 'Failed', pending: true }, 'error'],
  ])
    expect(getAudioPlayerStatus({ ...base, ...patch }, '/audio.mp3')).toBe(expected);
});

test('audio status render function exposes state while preserving the live region', async () => {
  const { AudioPlayer, AudioPlayerStatus } = await import('../src/components/library/audio-player');
  const html = render(
    <AudioPlayer src="/audio.mp3">
      <AudioPlayerStatus>
        {({ status, error }) => (
          <span>
            {status}: {error || 'Custom copy'}
          </span>
        )}
      </AudioPlayerStatus>
    </AudioPlayer>,
  );
  expect(html).toContain('role="status"');
  expect(html).toContain('aria-live="polite"');
  expect(html).toContain('Custom copy');
  expect(html).not.toContain('Ready to load audio.');
});

describe('image comparison composition', () => {
  const parts = async () => import('../src/components/library/image-comparison');
  test('shared percentage drives clip and accessible single-thumb value', async () => {
    const {
      ImageComparison,
      ImageComparisonViewport,
      ImageComparisonBefore,
      ImageComparisonAfter,
      ImageComparisonHandle,
    } = await parts();
    const html = render(
      <ImageComparison defaultValue={35} name="reveal">
        <ImageComparisonViewport>
          <ImageComparisonAfter>Edited scene</ImageComparisonAfter>
          <ImageComparisonBefore>Original scene</ImageComparisonBefore>
          <ImageComparisonHandle aria-label="Compare edits" />
        </ImageComparisonViewport>
      </ImageComparison>,
    );
    expect(html).toContain('--comparison-position:35%');
    expect(html).toContain('aria-label="Compare edits"');
    expect(html).toContain('type="range"');
    expect(html).toContain('value="35"');
    expect(html).toContain('35 percent before, 65 percent after');
    expect(html).toContain('Original scene');
    expect(html).toContain('Edited scene');
  });
  test('controlled endpoints, disabled input and caller styles are preserved', async () => {
    const { ImageComparison, ImageComparisonViewport, ImageComparisonHandle } = await parts();
    for (const value of [0, 100]) {
      const html = render(
        <ImageComparison
          value={value}
          disabled
          dir="rtl"
          className="custom-comparison"
          style={{ '--custom-ink': 'blue' }}
        >
          <ImageComparisonViewport>
            <ImageComparisonHandle />
          </ImageComparisonViewport>
        </ImageComparison>,
      );
      expect(html).toContain(`--comparison-position:${value}%`);
      expect(html).toContain('dir="rtl"');
      expect(html).toContain('disabled');
      expect(html).toContain('--custom-ink:blue');
      expect(html).toContain('custom-comparison');
    }
  });
  test('layer labels accept JSX and remain outside the clipped image', async () => {
    const {
      ImageComparison,
      ImageComparisonViewport,
      ImageComparisonBefore,
      ImageComparisonAfter,
      ImageComparisonHandle,
    } = await parts();
    const html = render(
      <ImageComparison>
        <ImageComparisonViewport followPointer={false}>
          <ImageComparisonAfter label={<em>Edited</em>}>After</ImageComparisonAfter>
          <ImageComparisonBefore label="Original">Before</ImageComparisonBefore>
          <ImageComparisonHandle />
        </ImageComparisonViewport>
      </ImageComparison>,
    );
    expect(html).toContain('data-follow-pointer="false"');
    expect(html).not.toContain('followPointer=');
    expect(html).toContain('data-side="before"');
    expect(html).toContain('data-side="after"');
    expect(html).toContain('<em>Edited</em>');
    expect(html).toContain('>Before</div><span');
    expect(html).toContain('z-20');
  });
  test('custom handle content and value text remain consumer-owned', async () => {
    const { ImageComparison, ImageComparisonViewport, ImageComparisonHandle } = await parts();
    const html = render(
      <ImageComparison format={(value) => `${value}% original`}>
        <ImageComparisonViewport>
          <ImageComparisonHandle>Drag</ImageComparisonHandle>
        </ImageComparisonViewport>
      </ImageComparison>,
    );
    expect(html).toContain('50% original');
    expect(html).toContain('Drag');
    expect(html).not.toContain('data-icon="caretleft"');
  });
});

describe('empty state composition', () => {
  const parts = async () => import('../src/components/library/empty-state');
  test('preserves native semantics and consumer-owned content and actions', async () => {
    const {
      EmptyState,
      EmptyStateHeader,
      EmptyStateTitle,
      EmptyStateDescription,
      EmptyStateContent,
      EmptyStateActions,
    } = await parts();
    const html = render(
      <EmptyState
        aria-labelledby="empty-title"
        className="custom-empty"
        style={{ maxWidth: '24rem' }}
      >
        <EmptyStateHeader>
          <EmptyStateTitle id="empty-title">No projects</EmptyStateTitle>
          <EmptyStateDescription>Create one to get started.</EmptyStateDescription>
        </EmptyStateHeader>
        <EmptyStateContent>
          <EmptyStateActions>
            <a href="/projects/new">Create project</a>
          </EmptyStateActions>
          <p>You can invite teammates later.</p>
        </EmptyStateContent>
      </EmptyState>,
    );
    expect(html).toContain('aria-labelledby="empty-title"');
    expect(html).toContain('<h2 id="empty-title"');
    expect(html).toContain('href="/projects/new"');
    expect(html).toContain('You can invite teammates later.');
    expect(html).toContain('custom-empty');
    expect(html).toContain('max-width:24rem');
    expect(html).not.toContain('role="alert"');
    expect(html).not.toContain('aria-live=');
  });
  test('media variants stay decorative and consume their styling prop', async () => {
    const { EmptyStateMedia } = await parts();
    const illustration = render(
      <EmptyStateMedia>
        <svg aria-label="Decorative illustration" />
      </EmptyStateMedia>,
    );
    const icon = render(
      <EmptyStateMedia variant="icon" className="custom-media">
        <svg />
      </EmptyStateMedia>,
    );
    expect(illustration).toContain('data-variant="illustration"');
    expect(illustration).toContain('aria-hidden="true"');
    expect(icon).toContain('data-variant="icon"');
    expect(icon).toContain('custom-media');
    expect(icon).not.toMatch(/\svariant="icon"/);
  });
  test('native hidden retains composition for CSS exit without leaking extra state props', async () => {
    const { EmptyState, EmptyStateTitle, EmptyStateActions } = await parts();
    const html = render(
      <EmptyState hidden>
        <EmptyStateTitle>No results</EmptyStateTitle>
        <EmptyStateActions>
          <button type="button">Clear</button>
        </EmptyStateActions>
      </EmptyState>,
    );
    expect(html).toContain('hidden=""');
    expect(html).toContain('No results');
    expect(html).toContain('[transition-behavior:allow-discrete]');
    expect(html).toContain('motion-reduce:transition-none');
    expect(html).not.toContain('isVisible=');
  });
  test('media and actions remain optional without placeholder markup', async () => {
    const { EmptyState, EmptyStateHeader, EmptyStateTitle, EmptyStateDescription } = await parts();
    const html = render(
      <EmptyState>
        <EmptyStateHeader>
          <EmptyStateTitle>Nothing here yet</EmptyStateTitle>
          <EmptyStateDescription>Updates will appear here.</EmptyStateDescription>
        </EmptyStateHeader>
      </EmptyState>,
    );
    expect(html).not.toContain('data-slot="empty-state-media"');
    expect(html).not.toContain('data-slot="empty-state-actions"');
    expect(html).not.toContain('min-h-');
  });
});

describe('tooltip composition', () => {
  const parts = async () => import('../src/components/library/tooltip');
  test('preserves named trigger semantics and native state', async () => {
    const { Tooltip, TooltipTrigger, TooltipContent } = await parts();
    const html = render(
      <Tooltip>
        <TooltipTrigger aria-label="Save page" aria-pressed={true} className="custom-trigger">
          Save
        </TooltipTrigger>
        <TooltipContent variant="bevel">Save for later</TooltipContent>
      </Tooltip>,
    );
    expect(html).toContain('aria-label="Save page"');
    expect(html).toContain('aria-pressed="true"');
    expect(html).toContain('custom-trigger');
    expect(html.match(/<button\b/g)?.length).toBe(1);
    expect(html).toContain('data-variant="bevel"');
  });
  test('render composes a button without nested interactive elements', async () => {
    const { Tooltip, TooltipTrigger } = await parts();
    const html = render(
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" />} aria-label="Connection details">
          Connection
        </TooltipTrigger>
      </Tooltip>,
    );
    expect(html.match(/<button\b/g)?.length).toBe(1);
    expect(html).toContain('data-slot="button"');
    expect(html).toContain('aria-label="Connection details"');
    expect(html).toContain('Connection');
  });
  test('multiple triggers share one root and keep their independent accessible names', async () => {
    const { Tooltip, TooltipTrigger, TooltipContent, createTooltipController } = await parts();
    const controller = createTooltipController();
    const html = render(
      <Tooltip controller={controller}>
        <TooltipTrigger payload="Inbox" aria-label="Open inbox">
          Inbox
        </TooltipTrigger>
        <TooltipTrigger payload="Saved" aria-label="Open saved items">
          Saved
        </TooltipTrigger>
        <TooltipContent>{({ payload }) => String(payload ?? '')}</TooltipContent>
      </Tooltip>,
    );
    expect(html.match(/<button\b/g)?.length).toBe(2);
    expect(html).toContain('aria-label="Open inbox"');
    expect(html).toContain('aria-label="Open saved items"');
    expect(html).not.toContain('payload=');
    expect(html).not.toContain('animated=');
  });
  test('closed tooltip does not add visible popup content during server rendering', async () => {
    const { Tooltip, TooltipTrigger, TooltipContent } = await parts();
    const html = render(
      <Tooltip disabled>
        <TooltipTrigger>Details</TooltipTrigger>
        <TooltipContent side="bottom">Extra details</TooltipContent>
      </Tooltip>,
    );
    expect(html).toContain('Details');
    expect(html).toContain('Extra details');
    expect(html).toMatch(/role="tooltip"[^>]* hidden=""/);
    expect(html).not.toContain('side="bottom"');
  });
});

describe('notice alert composition', () => {
  const parts = async () => import('../src/components/library/alert');
  test('semantic tones choose appropriate announcements without leaking custom props', async () => {
    const { Alert, AlertIcon, AlertContent, AlertTitle, AlertDescription } = await parts();
    for (const tone of ['neutral', 'info', 'success', 'warning', 'error']) {
      const html = render(
        <Alert tone={tone} variant="soft" duration={0}>
          <AlertIcon />
          <AlertContent>
            <AlertTitle>Request update</AlertTitle>
            <AlertDescription>Your changes are safe.</AlertDescription>
          </AlertContent>
        </Alert>,
      );
      expect(html).toContain(`role="${tone === 'error' ? 'alert' : 'status'}"`);
      expect(html).toContain(`data-tone="${tone}"`);
      expect(html).toContain('Request update');
      expect(html).toContain('aria-hidden="true"');
      expect(html).not.toContain('duration="0"');
    }
  });
  test('controlled visibility takes priority and closed content is hidden and inert', async () => {
    const { Alert, AlertTitle } = await parts();
    const closed = render(
      <Alert open={false} defaultOpen>
        <AlertTitle>Closed message</AlertTitle>
      </Alert>,
    );
    expect(closed).toContain('hidden=""');
    expect(closed).toContain('inert=""');
    expect(closed).toContain('Closed message');
    const open = render(
      <Alert open defaultOpen={false}>
        Visible message
      </Alert>,
    );
    expect(open).not.toContain('hidden=""');
    expect(open).not.toContain('inert=""');
    const uncontrolled = render(<Alert defaultOpen={false}>Initially closed</Alert>);
    expect(uncontrolled).toContain('hidden=""');
  });
  test('native overrides, actions and localized close labels are preserved', async () => {
    const { Alert, AlertContent, AlertActions, AlertClose } = await parts();
    const html = render(
      <Alert
        role="presentation"
        aria-atomic={false}
        className="custom-notice"
        style={{ maxWidth: '30rem' }}
      >
        <AlertContent>A consumer message</AlertContent>
        <AlertActions>
          <a href="/help">Get help</a>
        </AlertActions>
        <AlertClose aria-label="Fermer" disabled />
      </Alert>,
    );
    expect(html).toContain('role="presentation"');
    expect(html).toContain('aria-atomic="false"');
    expect(html).toContain('custom-notice');
    expect(html).toContain('max-width:30rem');
    expect(html).toContain('href="/help"');
    expect(html).toContain('aria-label="Fermer"');
    expect(html).toContain('disabled');
    expect(html.match(/<button\b/g)?.length).toBe(1);
    expect(html).not.toContain('data-slot="alert-icon"');
  });
  test('compact stripe supports title-only content and a bare optional icon', async () => {
    const { Alert, AlertIcon, AlertContent, AlertTitle } = await parts();
    const html = render(
      <Alert tone="warning" variant="stripe" dir="rtl">
        <AlertIcon />
        <AlertContent>
          <AlertTitle>Check this action carefully.</AlertTitle>
        </AlertContent>
      </Alert>,
    );
    expect(html).toContain('class="');
    expect(html).toContain('data-variant="stripe"');
    expect(html).toContain('dir="rtl"');
    expect(html).toContain('ps-7');
    expect(html).toContain('Check this action carefully.');
    expect(html).not.toContain('group-data-[variant=default]/alert:bg-');
  });
  test('custom icon content replaces the default without adding controls', async () => {
    const { Alert, AlertIcon } = await parts();
    const html = render(
      <Alert tone="success">
        <AlertIcon>
          <svg data-custom="true" />
        </AlertIcon>
      </Alert>,
    );
    expect(html).toContain('data-custom="true"');
    expect(html).not.toContain('data-icon="checkcircle"');
    expect(html).not.toContain('<button');
  });
});

describe('Rating', () => {
  test('renders default stars with size token, focusRing, and RTL clip-path', () => {
    const html = render(
      <Rating aria-label="Experience" defaultValue={3} size="lg">
        <RatingItem />
      </Rating>,
    );
    expect(html).toContain('data-slot="rating"');
    expect(html).toContain('data-size="lg"');
    expect(html).toContain('data-slot="rating-item"');
    expect(html).toContain('touch-manipulation');
    expect(html).toContain('data-slot="rating"');
    expect(html).toContain('rtl:[clip-path:');
    expect(html).toContain('lucide-star');

    const implicitHtml = render(<Rating aria-label="Implicit" defaultValue={2} />);
    expect(implicitHtml).toContain('data-slot="rating-item"');
    expect(implicitHtml).toContain('lucide-star');
  });

  test('supports readOnly, disabled, aria-invalid, and custom icon', () => {
    const html = render(
      <div>
        <Rating value={4.2} readOnly getValueLabel={(v, max) => `Rated ${v} of ${max}`} size="xs">
          <RatingItem icon={<svg data-custom-star="true" />} />
        </Rating>
        <Rating aria-label="Broken" required aria-invalid disabled max={3}>
          <RatingItem />
        </Rating>
      </div>,
    );
    expect(html).toContain('role="img"');
    expect(html).toContain('aria-label="Rated 4.2 of 5"');
    expect(html).toContain('data-custom-star="true"');
    expect(html).toContain('aria-invalid="true"');
    expect(html).toContain('data-disabled');
    expect(html).toContain('group-aria-invalid/rating:text-destructive/50');
  });
});

describe('Accordion', () => {
  test('renders vertical outline accordion with a touch target, and default open panel', () => {
    const html = render(
      <Accordion aria-label="FAQ" variant="outline" defaultValue={['a']}>
        <AccordionItem value="a">
          <AccordionHeader>
            <AccordionTrigger>Question A</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>Answer A</AccordionPanel>
        </AccordionItem>
        <AccordionItem value="b" disabled>
          <AccordionHeader>
            <AccordionTrigger>Question B</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>Answer B</AccordionPanel>
        </AccordionItem>
      </Accordion>,
    );
    expect(html).toContain('data-slot="accordion"');
    expect(html).toContain('data-variant="outline"');
    expect(html).toContain('data-orientation="vertical"');
    expect(html).toContain('touch-manipulation');
    expect(html).toContain('aria-expanded="true"');
    expect(html).toContain('data-open');
    expect(html).toContain('data-disabled');
  });

  test('renders horizontal pill accordion with leadingIcon', () => {
    const html = render(
      <Accordion aria-label="Phases" orientation="horizontal" variant="pill" defaultValue={['p1']}>
        <AccordionItem value="p1">
          <AccordionHeader>
            <AccordionTrigger aria-label="Phase 1">1</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>Phase 1 content</AccordionPanel>
        </AccordionItem>
      </Accordion>,
    );
    expect(html).toContain('data-orientation="horizontal"');
    expect(html).toContain('data-variant="pill"');
    expect(html).toContain('data-slot="accordion-trigger"');
    expect(html).toContain('Phase 1 content');
  });
});

describe('Toggle', () => {
  test('renders standalone toggle with focusRing, touch target, size, and pressed surface', () => {
    const html = render(
      <Toggle size="sm" defaultPressed aria-label="Bookmark">
        <ToggleIcon mirror>
          <svg data-toggle-svg="true" />
        </ToggleIcon>
        Save
      </Toggle>,
    );
    expect(html).toContain('data-slot="toggle"');
    expect(html).toContain('class="');
    expect(html).toContain('aria-pressed="true"');
    expect(html).toContain('data-pressed');
    expect(html).toContain('focus-visible:ring-3');
    expect(html).toContain('touch-manipulation');
    expect(html).toContain('data-mirror');
    expect(html).toContain('data-toggle-svg="true"');
  });

  test('renders ToggleGroup and vertical disabled state', () => {
    const html = render(
      <div>
        <ToggleGroup aria-label="Format" multiple defaultValue={['b']}>
          <Toggle value="b">B</Toggle>
          <Toggle value="i" disabled>
            I
          </Toggle>
        </ToggleGroup>
        <ToggleGroup aria-label="Axis" orientation="vertical">
          <Toggle value="x">X</Toggle>
        </ToggleGroup>
      </div>,
    );
    expect(html).toContain('data-slot="toggle-group"');
    expect(html).toContain('data-orientation="vertical"');
    expect(html).toContain('data-disabled');
  });
});

describe('OTPInput', () => {
  test('renders grouped slots, separator, default value, size, and state tokens', () => {
    const html = render(
      <OTPInput aria-label="Verification code" maxLength={4} defaultValue="07" size="lg">
        <OTPInputGroup>
          <OTPInputSlot index={0} />
          <OTPInputSlot index={1} />
        </OTPInputGroup>
        <OTPInputSeparator />
        <OTPInputGroup>
          <OTPInputSlot index={2} />
          <OTPInputSlot index={3} />
        </OTPInputGroup>
      </OTPInput>,
    );
    expect(html).toContain('data-slot="otp-input"');
    expect(html).toContain('data-size="lg"');
    expect(html).toContain('data-slot="otp-input"');
    expect(html).toContain('data-slot="otp-input-group"');
    expect(html).toContain('data-slot="otp-input-slot"');
    expect(html).toContain('data-slot="otp-input-separator"');
    expect(html).toContain('touch-manipulation');
    expect(html).toContain('data-active:ring-ring/15');
    expect(html).toContain('>0<');
    expect(html).toContain('>7<');
  });

  test('supports aria-invalid, disabled, readOnly, and custom slot children', () => {
    const html = render(
      <OTPInput aria-label="PIN" maxLength={2} defaultValue="9" aria-invalid disabled readOnly>
        <OTPInputGroup>
          <OTPInputSlot index={0}>{({ char }) => (char ? '*' : '_')}</OTPInputSlot>
          <OTPInputSlot index={1}>{({ char }) => (char ? '*' : '_')}</OTPInputSlot>
        </OTPInputGroup>
      </OTPInput>,
    );
    expect(html).toContain('aria-invalid="true"');
    expect(html).toContain('data-disabled');
    expect(html).toContain('readOnly=""');
    expect(html).toContain('>*<');
    expect(html).toContain('>_<');
  });
});

describe('NumberInput', () => {
  test('renders split and end button positions with controlHeights and focusRing', () => {
    const html = render(
      <NumberInput defaultValue={5} min={0} max={10} size="sm">
        <NumberInputScrubArea>Quantity</NumberInputScrubArea>
        <NumberInputGroup buttonPosition="end">
          <NumberInputDecrement />
          <NumberInputControl aria-label="Quantity" />
          <NumberInputIncrement />
        </NumberInputGroup>
      </NumberInput>,
    );
    expect(html).toContain('data-slot="number-input"');
    expect(html).toContain('class="');
    expect(html).toContain('data-button-position="end"');
    expect(html).toContain('h-8');
    expect(html).toContain('focus-visible:ring-3');
    expect(html).toContain('touch-manipulation');
    expect(html).toContain('data-slot="number-input-scrub-area"');
  });

  test('renders bottom button position', () => {
    const html = render(
      <NumberInput defaultValue={5} min={0} max={10}>
        <NumberInputGroup buttonPosition="bottom">
          <NumberInputDecrement />
          <NumberInputControl aria-label="Quantity" />
          <NumberInputIncrement />
        </NumberInputGroup>
      </NumberInput>,
    );
    expect(html).toContain('data-button-position="bottom"');
    expect(html).toContain('grid-cols-[1fr_auto_1fr]');
  });
});

describe('Radio', () => {
  test('renders RadioGroup and Radio with default indicator, size, focusRing, and invalid state', () => {
    const html = render(
      <RadioGroup aria-label="Speed" defaultValue="fast" aria-invalid>
        <Radio value="fast" size="lg" aria-label="Fast" />
        <Radio value="slow" size="xs" disabled aria-label="Slow">
          <RadioIndicator keepMounted />
        </Radio>
      </RadioGroup>,
    );
    expect(html).toContain('data-slot="radio-group"');
    expect(html).toContain('group/control');
    expect(html).toContain('data-slot="radio"');
    expect(html).toContain('data-size="lg"');
    expect(html).toContain('data-checked');
    expect(html).toContain('data-slot="radio-indicator"');
    expect(html).toContain('touch-manipulation');
    expect(html).toContain('focus-visible:ring-3');
    expect(html).toContain('data-disabled');
    expect(html).toContain('data-invalid:border-destructive');

    const customHtml = render(
      <Checkbox defaultChecked render={(props) => <Button {...props}>Follow</Button>} />,
    );
    expect(customHtml).toContain('Follow');
    expect(customHtml).toContain('rounded-');
  });
});

describe('Checkbox', () => {
  test('renders CheckboxGroup and Checkbox with default indicator, indeterminate, focusRing, and invalid state', () => {
    const html = render(
      <CheckboxGroup
        aria-label="Permissions"
        defaultValue={['read']}
        allValues={['read', 'write']}
        aria-invalid
      >
        <Checkbox parent aria-label="Select all" />
        <Checkbox value="read" size="lg" aria-label="Read" />
        <Checkbox value="write" size="xs" disabled aria-label="Write">
          <CheckboxIndicator keepMounted />
        </Checkbox>
      </CheckboxGroup>,
    );
    expect(html).toContain('data-slot="checkbox-group"');
    expect(html).toContain('group/control');
    expect(html).toContain('data-slot="checkbox"');
    expect(html).toContain('data-indeterminate');
    expect(html).toContain('data-checked');
    expect(html).toContain('data-size="lg"');
    expect(html).toContain('data-slot="checkbox-indicator"');
    expect(html).toContain('touch-manipulation');
    expect(html).toContain('focus-visible:ring-3');
    expect(html).toContain('data-disabled');
    expect(html).toContain('data-invalid:border-destructive');

    const customHtml = render(
      <Checkbox defaultChecked render={(props) => <Button {...props}>Follow</Button>} />,
    );
    expect(customHtml).toContain('Follow');
    expect(customHtml).toContain('rounded-');
  });
});

describe('InputGroup', () => {
  test('renders horizontal and vertical groups with sized text and controls', () => {
    const html = render(
      <>
        <InputGroup size="sm" aria-label="Branch">
          <InputGroupItem>
            <InputGroupText size="sm">branch</InputGroupText>
          </InputGroupItem>
          <InputGroupItem>
            <Button variant="outline" size="sm">
              main
            </Button>
          </InputGroupItem>
        </InputGroup>
        <InputGroup orientation="vertical" aria-label="Zoom">
          <InputGroupItem>
            <Button size="icon-sm" aria-label="Zoom in">
              +
            </Button>
          </InputGroupItem>
          <InputGroupItem>
            <Button size="icon-sm" aria-label="Zoom out">
              -
            </Button>
          </InputGroupItem>
        </InputGroup>
      </>,
    );
    expect(html).toContain('role="group"');
    expect(html).toContain('data-slot="input-group"');
    expect(html).toContain('data-orientation="horizontal"');
    expect(html).toContain('data-orientation="vertical"');
    expect(html).toContain('data-slot="input-group-text"');
    expect(html).toContain('class="');
    expect(html).toContain('h-8');
  });
});

describe('Input', () => {
  test('renders standard, underline, and invalid states with controlHeights and focusRing', () => {
    const html = render(
      <div>
        <Input aria-label="Email" type="email" size="sm" description="Work email" />
        <Input aria-label="Name" variant="underline" aria-invalid />
      </div>,
    );
    expect(html).toContain('data-slot="input"');
    expect(html).toContain('class="');
    expect(html).toContain('h-8');
    expect(html).toContain('bg-card');
    expect(html).toContain('text-card-foreground');
    expect(html).toContain('touch-manipulation');
    expect(html).toContain('focus-visible:ring-3');
    expect(html).toContain('data-[variant=underline]:ring-0!');
    expect(html).toContain('data-[variant=underline]:ring-0!');
    expect(html).toContain('data-invalid="true"');
  });
});

describe('Select', () => {
  test('renders SelectField, SelectLabel, SelectTrigger, and SelectContent with controlHeights and focusRing', () => {
    const html = render(
      <SelectField>
        <Select items={[{ value: 'a', label: 'Alpha' }]} defaultValue="a" size="lg" open>
          <SelectLabel placement="inset">Mode</SelectLabel>
          <SelectTrigger inset aria-invalid>
            <SelectValue />
          </SelectTrigger>
          <SelectDescription invalid>Required choice</SelectDescription>
          <SelectContent>
            <SelectItem value="a">
              <SelectItemText>Alpha</SelectItemText>
              <SelectItemIndicator />
            </SelectItem>
          </SelectContent>
        </Select>
      </SelectField>,
    );
    expect(html).toContain('data-slot="select"');
    expect(html).toContain('group/control');
    expect(html).toContain('pointer-events-none');
    expect(html).toContain('bg-popover');
    expect(html).toContain('text-popover-foreground');
    expect(html).toContain('touch-manipulation');
    expect(html).toContain('focus-visible:ring-3');
    expect(html).toContain('data-slot="select-description"');
    expect(html).toContain('text-destructive');
  });
});

describe('DropdownMenu', () => {
  test('renders DropdownMenuContent, items, animated indicator, slidingHighlight, and touch targets', () => {
    const html = render(
      <DropdownMenu open size="sm">
        <DropdownMenuTrigger>Actions</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Edit</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuCheckboxItem checked>
            Pin
            <DropdownMenuItemIndicator />
          </DropdownMenuCheckboxItem>
          <DropdownMenuItem variant="destructive" disabled>
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );
    expect(html).toContain('class="');
    expect(html).toContain('bg-popover');
    expect(html).toContain('text-popover-foreground');
    expect(html).toContain('data-slot="menu-item"');
    expect(html).toContain('bg-primary/10');
    expect(html).toContain('rounded-(--concentric-radius)');
    expect(html).toContain('touch-manipulation');
    expect(html).toContain('[@media(pointer:coarse)]:min-h-11');
    expect(html).toContain('group/dropdown-menu-indicator');
    expect(html).toContain('stroke-dasharray="24"');
    expect(html).toContain('data-slot="separator"');
  });

  test('styles DropdownMenuTrigger directly without nesting buttons', () => {
    const html = render(
      <DropdownMenu>
        <DropdownMenuTrigger variant="primary">Project actions</DropdownMenuTrigger>
      </DropdownMenu>,
    );
    expect(html).toContain('Project actions');
    expect(html).toContain('bg-primary');
    expect(html.match(/<button\b/g)?.length).toBe(1);
  });
});

describe('Popover', () => {
  test('renders PopoverTrigger with a secondary default, primary override, and shared sliding highlight', () => {
    const defaultHtml = render(
      <Popover open>
        <PopoverTrigger>Details</PopoverTrigger>
        <PopoverContent>
          <PopoverList>
            <PopoverAction>Copy link</PopoverAction>
          </PopoverList>
        </PopoverContent>
      </Popover>,
    );
    expect(defaultHtml).toContain('Details');
    expect(defaultHtml).toContain('data-variant="secondary"');
    expect(defaultHtml).toContain('--surface-padding');
    expect(defaultHtml).toContain('bg-primary/10');
    expect(defaultHtml).toContain('rounded-(--concentric-radius)');
    expect(defaultHtml).toContain('touch-manipulation');
    expect(defaultHtml).toContain('[@media(pointer:coarse)]:min-h-11');

    const promotedHtml = render(
      <Popover>
        <PopoverTrigger variant="primary">Custom trigger</PopoverTrigger>
      </Popover>,
    );
    expect(promotedHtml).toContain('Custom trigger');
    expect(promotedHtml).toContain('bg-primary');
    expect(promotedHtml.match(/<button\b/g)?.length).toBe(1);
  });
});

describe('TokenInput', () => {
  test('renders TokenInputEditor with bg-card, focusRing, size, and token remove button', () => {
    const html = render(
      <TokenInput
        defaultValue={[{ id: '1', type: 'mention', value: 'alex', label: 'Alex' }, ' review']}
      >
        <TokenInputEditor size="sm" aria-label="Mentions" />
      </TokenInput>,
    );
    expect(html).toContain('bg-card');
    expect(html).toContain('text-card-foreground');
    expect(html).toContain('class="');
    expect(html).toContain('data-slot="token-input-editor"');
    expect(html).toContain('touch-manipulation');
    expect(html).toContain('focus-visible:ring-3');
    expect(html).toContain('Alex');
    expect(html).toContain('data-slot="token-input-editor"');
    expect(html).toContain('data-slot="token-input-host"');
  });
});

describe('sized UI SDK parts', () => {
  test('collapsible inherits md and lets a trigger override its size', async () => {
    const { Collapsible, CollapsibleTrigger, CollapsiblePanel } = await import(
      '../src/components/library/collapsible'
    );
    const html = render(
      <Collapsible variant="card" defaultOpen>
        <CollapsibleTrigger>Delivery</CollapsibleTrigger>
        <CollapsiblePanel>Ships tomorrow</CollapsiblePanel>
      </Collapsible>,
    );
    expect(html).toContain('data-slot="collapsible-trigger"');
    expect(html).toContain('class="');
    expect(html).toContain('aria-expanded="true"');
    expect(html).toContain('Ships tomorrow');
  });

  test('pagination keeps native list and current-page semantics', async () => {
    const { Pagination, PaginationList } = await import('../src/components/library/pagination');
    const html = render(
      <Pagination aria-label="Search pages" pageCount={5} defaultPage={2}>
        <PaginationList />
      </Pagination>,
    );
    expect(html).toContain('data-size="md"');
    expect(html).toContain('<ul');
    expect(html).toContain('aria-current="page"');
    expect(html).toContain('Page 2');
  });

  test('tree renders sized rows from paths within the client wrapper', async () => {
    const { Tree } = await import('../src/components/library/tree');
    const html = render(
      <Tree
        aria-label="Files"
        size="lg"
        paths={['src/index.ts']}
        defaultExpanded={['src']}
        checkable
      />,
    );
    expect(html).toContain('role="tree"');
    expect(html).toContain('data-size="lg"');
    expect(html).toContain('data-slot="tree-indicator"');
    expect(html).toContain('data-slot="tree-checkbox"');
    expect(html).toContain('index.ts');
  });
});

describe('Field, Combobox, Command, and Drawer', () => {
  test('Field associates the control with its label, description, and active error', async () => {
    const { Field, FieldLabel, FieldDescription, FieldError } = await import(
      '../src/components/library/field'
    );
    const html = render(
      <Field name="email" invalid>
        <FieldLabel>Work email</FieldLabel>
        <Input />
        <FieldDescription>Use your company address.</FieldDescription>
        <FieldError match={true}>This email is already registered.</FieldError>
      </Field>,
    );
    const id = html.match(/<input[^>]*\sid="([^"]+)"/)?.[1];
    expect(id).toBeTruthy();
    expect(html).toContain(`for="${id}"`);
    expect(html).toContain('name="email"');
    expect(html).toContain('aria-invalid="true"');
    expect(html).toContain('aria-describedby=');
    expect(html).toContain('This email is already registered.');
  });

  test('Combobox retains the listbox relationship and controlled selection', async () => {
    const { Combobox, ComboboxContent, ComboboxInput, ComboboxItem, ComboboxList } = await import(
      '../src/components/library/combobox'
    );
    const html = render(
      <Combobox open presentation="popover" value="design">
        <ComboboxInput aria-label="Choose team" size="sm" />
        <ComboboxContent>
          <ComboboxList>
            <ComboboxItem value="design">Design</ComboboxItem>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>,
    );
    expect(html).toContain('role="combobox"');
    expect(html).toContain('role="listbox"');
    expect(html).toContain('aria-selected="true"');
    expect(html).toContain('data-presentation="popover"');
    expect(html).toContain('class="');
  });

  test('Command renders actionable and disabled choices under a named search field', async () => {
    const { Command, CommandInput, CommandItem, CommandList } = await import(
      '../src/components/library/command'
    );
    const html = render(
      <Command>
        <CommandInput aria-label="Find actions" />
        <CommandList>
          <CommandItem value="open">Open project</CommandItem>
          <CommandItem value="archive" disabled>
            Archive project
          </CommandItem>
        </CommandList>
      </Command>,
    );
    expect(html).toContain('aria-label="Find actions"');
    expect(html).toContain('role="listbox"');
    expect(html).toContain('aria-disabled="true"');
    expect(html).toContain('Open project');
  });

  test('Drawer renders an accessible dialog and sized native triggers', async () => {
    const { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerTitle, DrawerTrigger } =
      await import('../src/components/library/drawer');
    const html = render(
      <Drawer open side="end">
        <DrawerTrigger>Filters</DrawerTrigger>
        <DrawerContent>
          <DrawerTitle>Project filters</DrawerTitle>
          <DrawerDescription>Filter by status.</DrawerDescription>
          <DrawerClose>Done</DrawerClose>
        </DrawerContent>
      </Drawer>,
    );
    expect(html).toContain('role="dialog"');
    expect(html).toContain('aria-labelledby=');
    expect(html).toContain('data-slot="drawer-description"');
    expect(html).toContain('class="');
    expect(html.match(/<button\b/g)).toHaveLength(2);
  });
});

describe('toast and progress composition', () => {
  test('ToastRegion preserves placement and independently managed queues', async () => {
    const { createToaster, ToastRegion } = await import('../src/components/library/toast');
    const toaster = createToaster();
    const isolated = createToaster();
    const id = toaster.loading('Uploading', { duration: Infinity });
    expect(isolated.update(id, { title: 'Uploaded' })).toBe(false);
    expect(toaster.update(id, { title: 'Uploaded', type: 'success' })).toBe(true);
    const html = render(
      <ToastRegion
        toaster={toaster}
        aria-label="Upload notifications"
        size="sm"
        side="top"
        align="center"
      />,
    );
    expect(html).toContain('data-slot="toast-region"');
    expect(html).toContain('data-side="top"');
    expect(html).toContain('data-align="center"');
    expect(html).toContain('class="');
    toaster.dismiss();
  });

  test('Progress exposes bounds and value while its visible value is decorative', async () => {
    const { Progress, ProgressLabel, ProgressTrack, ProgressValue } = await import(
      '../src/components/library/progress'
    );
    const html = render(
      <Progress size="lg" value={3} max={12}>
        <ProgressLabel>File upload</ProgressLabel>
        <ProgressValue />
        <ProgressTrack />
      </Progress>,
    );
    expect(html).toContain('role="progressbar"');
    expect(html).toContain('aria-valuenow="3"');
    expect(html).toContain('aria-valuemax="12"');
    expect(html).toContain('data-size="lg"');
    expect(html).toContain('width:25%');
    expect(html).toMatch(
      /<span(?=[^>]*data-slot="progress-value")(?=[^>]*aria-hidden="true")[^>]*>/,
    );
  });

  test('indeterminate Progress omits the current numeric value', async () => {
    const { Progress, ProgressTrack } = await import('../src/components/library/progress');
    const html = render(
      <Progress value={null} aria-label="Preparing export">
        <ProgressTrack />
      </Progress>,
    );
    expect(html).toContain('data-indeterminate');
    expect(html).not.toContain('aria-valuenow');
    expect(html).toContain('data-slot="progress-indicator"');
  });
});

describe('Meter contracts', () => {
  test('exposes named range and formatted reading without duplicate announcements', async () => {
    const { Meter, MeterLabel, MeterValue, MeterTrack, MeterIndicator } = await import(
      '../src/components/library/meter'
    );
    const html = render(
      <Meter
        aria-label="Credit score"
        value={720}
        min={300}
        max={850}
        format={{ style: 'decimal' }}
      >
        <MeterLabel>Credit score</MeterLabel>
        <MeterValue />
        <MeterTrack>
          <MeterIndicator />
        </MeterTrack>
      </Meter>,
    );
    expect(html).toContain('role="meter"');
    expect(html).toContain('aria-valuenow="720"');
    expect(html).toContain('aria-valuemin="300"');
    expect(html).toContain('aria-valuemax="850"');
    expect(html).toContain('aria-label="Credit score"');
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain('720');
  });
  test('clamps bounds and preserves custom accessible value text and native props', async () => {
    const { Meter, MeterValue, MeterTrack, MeterIndicator } = await import(
      '../src/components/library/meter'
    );
    for (const [value, expected] of [
      [-20, 0],
      [120, 100],
    ]) {
      const html = render(
        <Meter
          value={value}
          aria-label="Quota"
          size="xs"
          dir="rtl"
          getValueLabel={() => 'Workspace quota'}
        >
          <MeterValue>Custom reading</MeterValue>
          <MeterTrack>
            <MeterIndicator />
          </MeterTrack>
        </Meter>,
      );
      expect(html).toContain(`aria-valuenow="${expected}"`);
      expect(html).toContain('aria-valuetext="Workspace quota"');
      expect(html).toContain('Custom reading');
      expect(html).toContain('data-size="xs"');
      expect(html).toContain('dir="rtl"');
    }
  });
});

describe('Meter breakdown', () => {
  test('composes independently styled segments and omits invalid values', async () => {
    const { Meter, MeterTrack, MeterBreakdown, MeterSegment } = await import(
      '../src/components/library/meter'
    );
    const html = render(
      <Meter value={30} aria-label="Storage">
        <MeterTrack>
          <MeterBreakdown>
            <MeterSegment value={20} aria-label="Files" className="bg-chart-1" />
            <MeterSegment value={10} aria-label="Chat" />
            <MeterSegment value={0} aria-label="Empty" />
            <MeterSegment value={NaN} aria-label="Invalid" />
          </MeterBreakdown>
        </MeterTrack>
      </Meter>,
    );
    expect(html).toContain('aria-label="Files"');
    expect(html).toContain('aria-label="Chat"');
    expect(html).toContain('flex-grow:20');
    expect(html).not.toContain('aria-label="Empty"');
    expect(html).not.toContain('aria-label="Invalid"');
  });
});

describe('Clipboard composition', () => {
  test('renders an accessible non-submit trigger without touching the clipboard on the server', async () => {
    const { Clipboard, ClipboardTrigger, ClipboardIcon, ClipboardLabel } = await import(
      '../src/components/library/clipboard'
    );
    const html = render(
      <Clipboard value="hello">
        <ClipboardTrigger>
          <ClipboardIcon />
          <ClipboardLabel />
        </ClipboardTrigger>
      </Clipboard>,
    );
    expect(html).toContain('type="button"');
    expect(html).toContain('data-state="idle"');
    expect(html).toContain('Copy');
    expect(html).toContain('role="status"');
    expect(html).not.toContain('Copied to clipboard.');
  });
  test('preserves disabled, size, variant, and custom labels', async () => {
    const { Clipboard, ClipboardTrigger, ClipboardLabel } = await import(
      '../src/components/library/clipboard'
    );
    const html = render(
      <Clipboard value="">
        <ClipboardTrigger disabled size="xs" variant="ghost" aria-label="Copy invite">
          <ClipboardLabel idle="Copy invitation" />
        </ClipboardTrigger>
      </Clipboard>,
    );
    expect(html).toContain('disabled');
    expect(html).toContain('data-size="xs"');
    expect(html).toContain('data-variant="ghost"');
    expect(html).toContain('aria-label="Copy invite"');
    expect(html).toContain('Copy invitation');
  });
});

describe('Color Picker control styling', () => {
  test('root size scales composed parts while a part can override its size', async () => {
    const {
      ColorPicker,
      ColorPickerArea,
      ColorPickerAreaThumb,
      ColorPickerSlider,
      ColorPickerSliderThumb,
      ColorPickerInput,
      ColorPickerEyeDropper,
    } = await import('../src/components/library/color-picker');
    const html = render(
      <ColorPicker aria-label="Accent" defaultValue="#0ea5e9" size="lg">
        <ColorPickerArea aria-label="Saturation and brightness">
          <ColorPickerAreaThumb />
        </ColorPickerArea>
        <ColorPickerSlider channel="hue" aria-label="Hue">
          <ColorPickerSliderThumb />
        </ColorPickerSlider>
        <ColorPickerInput aria-label="CSS color" />
        <ColorPickerEyeDropper aria-label="Pick from screen" size="icon-xs" />
      </ColorPicker>,
    );

    expect(html).toContain('data-size="lg"');
    expect(html).toContain('aspect-[3/2]');
    expect(html).toContain('data-size="icon-xs"');
  });

  test('forwards input and button variants, sizes, and native attributes', async () => {
    const { ColorPicker, ColorPickerInput, ColorPickerChannelInput, ColorPickerEyeDropper } =
      await import('../src/components/library/color-picker');
    const html = render(
      <ColorPicker aria-label="Accent" defaultValue="#0ea5e9">
        <ColorPickerInput aria-label="CSS color" variant="ghost" size="lg" />
        <ColorPickerChannelInput channel="hue" aria-label="Hue" variant="filled" size="xs" />
        <ColorPickerEyeDropper aria-label="Pick from screen" variant="secondary" size="icon-sm" />
      </ColorPicker>,
    );

    expect(html).toContain('data-variant="ghost"');
    expect(html).toContain('data-size="lg"');
    expect(html).toContain('data-slot="color-picker-input"');
    expect(html).toContain('data-variant="filled"');
    expect(html).toContain('data-size="xs"');
    expect(html).toContain('data-variant="secondary"');
    expect(html).toContain('data-size="icon-sm"');
    expect(html).toContain('aria-label="Pick from screen"');
  });
});

describe('Avatar', () => {
  test('renders image, fallback, variants, sizes, group, and interactive render prop', async () => {
    const { Avatar, AvatarImage, AvatarFallback, AvatarGroup, AvatarStatus } = await import(
      '../src/components/library/avatar'
    );
    const html = render(
      <AvatarGroup aria-label="Team">
        <Avatar>
          <AvatarImage src="https://example.com/a.png" alt="Ada Lovelace" />
          <AvatarFallback>AL</AvatarFallback>
          <AvatarStatus status="online" />
        </Avatar>
        <Avatar variant="rounded" size="lg" render={<button type="button" aria-label="Profile" />}>
          <AvatarFallback>GH</AvatarFallback>
          <AvatarStatus status="busy" />
        </Avatar>
      </AvatarGroup>,
    );

    expect(html).toContain('data-slot="avatar-group"');
    expect(html).toContain('data-slot="avatar"');
    expect(html).toContain('data-slot="avatar-image"');
    expect(html).toContain('data-slot="avatar-fallback"');
    expect(html).toContain('data-slot="avatar-status"');
    expect(html).toContain('data-status="online"');
    expect(html).toContain('data-status="busy"');
    expect(html).toContain('data-variant="circle"');
    expect(html).toContain('data-size="md"');
    expect(html).toContain('data-variant="rounded"');
    expect(html).toContain('data-size="lg"');
    expect(html).toContain('alt="Ada Lovelace"');
    expect(html).toContain('AL');
    expect(html).toContain('<button');
    expect(html).toContain('aria-label="Profile"');
  });
});

describe('Calendar', () => {
  test('Calendar and Date Picker reserve six week rows by default', async () => {
    const { Calendar } = await import('../src/components/library/calendar');
    const { DatePicker } = await import('../src/components/library/date-picker');
    const calendar = render(<Calendar defaultMonth="2026-02" />);
    const picker = render(<DatePicker defaultOpen defaultMonth="2026-02" />);
    const compact = render(<Calendar defaultMonth="2026-02" fixedWeeks={false} />);

    expect(calendar.match(/data-slot="calendar-week"/g)).toHaveLength(6);
    expect(picker.match(/data-slot="calendar-week"/g)).toHaveLength(6);
    expect(compact.match(/data-slot="calendar-week"/g)).toHaveLength(4);
  });

  test('renders month grid, navigation, sizes, and month/year selectors', async () => {
    const {
      Calendar,
      CalendarGrids,
      CalendarMonthSelect,
      CalendarNext,
      CalendarPrevious,
      CalendarYearSelect,
    } = await import('../src/components/library/calendar');

    const defaultHtml = render(<Calendar size="sm" defaultValue="2026-10-16" />);
    for (const months of [0, Number.NaN, Number.POSITIVE_INFINITY]) {
      const html = render(<Calendar months={months} defaultValue="2026-10-16" />);
      expect(html.match(/data-slot="calendar-grid"/g)).toHaveLength(1);
    }
    expect(defaultHtml).toContain('data-slot="calendar"');
    expect(defaultHtml).toContain('data-size="sm"');
    expect(defaultHtml).toContain('data-slot="calendar-grids"');
    expect(defaultHtml).toContain('data-slot="calendar-grid"');
    expect(defaultHtml).toContain('data-slot="calendar-day"');
    expect(defaultHtml).toContain('data-selected=""');

    const composedHtml = render(
      <Calendar defaultValue="1995-06-15" min="1950-01-01" max="2030-12-31">
        <CalendarPrevious />
        <CalendarMonthSelect aria-label="Month" />
        <CalendarYearSelect aria-label="Year" />
        <CalendarNext />
        <CalendarGrids />
      </Calendar>,
    );
    expect(composedHtml).toContain('data-slot="calendar-month-select"');
    expect(composedHtml).toContain('data-slot="calendar-year-select"');
    expect(composedHtml).toContain('aria-label="Month"');
    expect(composedHtml).toContain('aria-label="Year"');
  });
});

describe('Carousel', () => {
  test('renders viewport, slides, button controls, indicators, and vertical orientation', async () => {
    const {
      Carousel,
      CarouselContent,
      CarouselIndicator,
      CarouselIndicatorGroup,
      CarouselItem,
      CarouselNext,
      CarouselPlayToggle,
      CarouselPrevious,
      CarouselViewport,
    } = await import('../src/components/library/carousel');

    const html = render(
      <Carousel aria-label="Showcase" orientation="vertical" interval={3000}>
        <CarouselViewport>
          <CarouselContent>
            <CarouselItem>Slide 1</CarouselItem>
            <CarouselItem>Slide 2</CarouselItem>
          </CarouselContent>
        </CarouselViewport>
        <CarouselPrevious />
        <CarouselPlayToggle />
        <CarouselNext />
        <CarouselIndicatorGroup aria-label="Slides">
          <CarouselIndicator page={1} aria-label="Slide 1" />
          <CarouselIndicator page={2} aria-label="Slide 2" />
        </CarouselIndicatorGroup>
      </Carousel>,
    );

    expect(html).toContain('data-slot="carousel"');
    expect(html).toContain('data-orientation="vertical"');
    expect(html).toContain('data-slot="carousel-viewport"');
    expect(html).toContain('data-slot="carousel-content"');
    expect(html).toContain('data-slot="carousel-item"');
    expect(html).toContain('data-slot="carousel-previous"');
    expect(html).toContain('data-slot="carousel-next"');
    expect(html).toContain('data-slot="carousel-play-toggle"');
    expect(html).toContain('data-slot="carousel-indicator-group"');
    expect(html).toContain('data-slot="carousel-indicator"');
    expect(html).toContain('aria-label="Previous slide"');
    expect(html).toContain('aria-label="Next slide"');
    expect(html).toContain('Start autoplay');
    const playingHtml = render(
      <Carousel interval={3000} defaultPlaying>
        <CarouselPlayToggle />
      </Carousel>,
    );
    expect(playingHtml).toContain('Pause autoplay');
  });
});

describe('PasswordInput', () => {
  test('renders control, visibility toggle, variants, sizes, and defaultVisible state', async () => {
    const { PasswordInput, PasswordInputControl, PasswordInputToggle } = await import(
      '../src/components/library/password-input'
    );

    const hiddenHtml = render(
      <PasswordInput variant="outline" size="sm" defaultValue="secret">
        <PasswordInputControl id="pw-field" placeholder="Enter password" />
        <PasswordInputToggle />
      </PasswordInput>,
    );

    expect(hiddenHtml).toContain('data-slot="password-input"');
    expect(hiddenHtml).toContain('data-variant="outline"');
    expect(hiddenHtml).toContain('data-size="sm"');
    expect(hiddenHtml).toContain('type="password"');
    expect(hiddenHtml).toContain('aria-pressed="false"');
    expect(hiddenHtml).toContain('Show password');

    const visibleHtml = render(
      <PasswordInput defaultVisible defaultValue="secret">
        <PasswordInputControl id="pw-visible" />
        <PasswordInputToggle />
      </PasswordInput>,
    );

    expect(visibleHtml).toContain('type="text"');
    expect(visibleHtml).toContain('aria-pressed="true"');
    expect(visibleHtml).toContain('Hide password');
  });
});

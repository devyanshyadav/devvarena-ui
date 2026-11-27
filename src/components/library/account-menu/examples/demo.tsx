'use client';

import { useTheme } from 'fumadocs-ui/provider/base';
import { useState } from 'react';
import { AccountMenu, type AccountMenuProps } from '@/components/library/account-menu';
import {
  DropdownMenuCheckboxItem,
  DropdownMenuGroup,
  DropdownMenuItem,
} from '@/components/library/dropdown-menu';
import {
  DvCrown,
  DvHelp,
  DvIntegrations,
  DvMoon,
  DvSignOut,
  DvSliders,
  DvUser,
  DvUsers,
} from '@/components/library/dv-icons';
import { Separator } from '@/components/library/separator';
import { Switch, SwitchThumb } from '@/components/library/switch';

function AccountMenuDemo({ variant, size }: Pick<AccountMenuProps, 'variant' | 'size'>) {
  const { resolvedTheme, setTheme } = useTheme();
  const [message, setMessage] = useState('');
  const dark = resolvedTheme === 'dark';

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <AccountMenu name="Alex Morgan" email="alex@studio.example" variant={variant} size={size}>
        <DropdownMenuItem
          label="Upgrade profile"
          data-highlight-disabled
          className="w-full border border-black/5 bg-[#f3b5cc] bg-[linear-gradient(110deg,#ffbf8c_0%,#f3a9c3_48%,#bca7f3_100%)] font-semibold text-[#102d38] data-highlighted:text-[#102d38] shadow-[inset_0_1px_0_rgb(255_255_255/0.5),0_1px_2px_rgb(0_0_0/0.06)] [text-shadow:none] hover:bg-[#f3b5cc] hover:brightness-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          onSelect={() => setMessage('Upgrade requested. Connect your billing flow here.')}
        >
          <DvCrown aria-hidden="true" />
          Upgrade profile
        </DropdownMenuItem>
        <Separator className="my-1" />
        <DropdownMenuGroup>
          <DropdownMenuItem render={<a href="/docs/components/job-card" />}>
            <DvUser aria-hidden="true" />
            My profile
          </DropdownMenuItem>
          <DropdownMenuItem render={<a href="/docs/components" />}>
            <DvIntegrations aria-hidden="true" />
            Integrations
          </DropdownMenuItem>
          <DropdownMenuItem render={<a href="/docs/components/select" />}>
            <DvSliders aria-hidden="true" />
            Settings
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <Separator className="my-1" />
        <DropdownMenuGroup>
          <DropdownMenuItem
            onSelect={() =>
              setMessage('Community requested. Connect your community destination here.')
            }
          >
            <DvUsers aria-hidden="true" />
            Community
          </DropdownMenuItem>
          <DropdownMenuItem render={<a href="/docs" />}>
            <DvHelp aria-hidden="true" />
            Help center
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <Separator className="my-1" />
        <DropdownMenuCheckboxItem
          value="dark-mode"
          checked={dark}
          onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
          closeOnSelect={false}
          className="pe-2.5"
        >
          <DvMoon aria-hidden="true" />
          Dark mode
          <span aria-hidden="true" inert className="pointer-events-none ms-auto">
            <Switch size="sm" checked={dark} readOnly tabIndex={-1}>
              <SwitchThumb />
            </Switch>
          </span>
        </DropdownMenuCheckboxItem>
        <Separator className="my-1" />
        <DropdownMenuItem
          destructive
          onSelect={() =>
            setMessage('Sign-out requested. Connect your authentication provider here.')
          }
        >
          <DvSignOut aria-hidden="true" />
          Sign out
        </DropdownMenuItem>
      </AccountMenu>
      <p role="status" className="m-0 min-h-5 max-w-xs text-center text-xs text-muted-foreground">
        {message}
      </p>
    </div>
  );
}

export { AccountMenuDemo };

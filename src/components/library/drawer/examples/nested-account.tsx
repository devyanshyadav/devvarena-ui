'use client';

import { useId, useState } from 'react';
import { Badge } from '@/components/library/badge';
import { Button } from '@/components/library/button';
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
import { DvKey, DvShieldCheck } from '@/components/library/dv-icons';
import { Input } from '@/components/library/input';
import { Label } from '@/components/library/label';
import { Separator } from '@/components/library/separator';

type DrawerSide = 'bottom' | 'end' | 'start' | 'top';

const sides: { value: DrawerSide; label: string }[] = [
  { value: 'bottom', label: 'Bottom' },
  { value: 'end', label: 'End' },
  { value: 'start', label: 'Start' },
  { value: 'top', label: 'Top' },
];

function DrawerNestedAccountDemo() {
  const fieldId = useId();
  const [side, setSide] = useState<DrawerSide>('bottom');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('Open Account, then open Change password to see stacking.');

  async function savePassword() {
    await new Promise<void>((resolve) => setTimeout(resolve, 900));
    setPassword('');
    setStatus('Password updated cleanly.');
  }

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-3.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {sides.map((option) => (
          <Button
            key={option.value}
            size="xs"
            variant={side === option.value ? 'primary' : 'outline'}
            onClick={() => setSide(option.value)}
          >
            {option.label}
          </Button>
        ))}
      </div>

      <Drawer side={side}>
        <DrawerTrigger>
          <DvShieldCheck aria-hidden="true" />
          Account security
        </DrawerTrigger>
        <DrawerBackdrop />
        <DrawerContent>
          <DrawerHandle aria-label="Drag account drawer" />
          <DrawerHeader separator>
            <DrawerTitle>Account security</DrawerTitle>
            <DrawerClose />
            <DrawerDescription>Manage sign-in credentials and active protection.</DrawerDescription>
          </DrawerHeader>
          <DrawerBody className="space-y-3 text-sm">
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted-foreground">Email</span>
              <span className="font-medium text-foreground">hollis@acme.dev</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted-foreground">Password</span>
              <span className="text-xs text-muted-foreground">Changed 3 months ago</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted-foreground">Two-factor auth</span>
              <Badge size="xs" status="success" icon={null}>
                Enabled
              </Badge>
            </div>
          </DrawerBody>
          <DrawerFooter className="justify-between">
            <Drawer side={side}>
              <DrawerTrigger variant="outline" size="sm">
                <DvKey aria-hidden="true" />
                Change password
              </DrawerTrigger>
              <DrawerBackdrop />
              <DrawerContent className="max-w-sm">
                <DrawerHandle aria-label="Drag password drawer" />
                <DrawerHeader separator>
                  <DrawerTitle>Change password</DrawerTitle>
                  <DrawerClose />
                  <DrawerDescription>
                    Parent drawer scales back while this nested sheet is open.
                  </DrawerDescription>
                </DrawerHeader>
                <DrawerBody>
                  <div className="relative grid w-full min-w-0 gap-2">
                    <Label htmlFor={`${fieldId}-1`}>{'New password'}</Label>
                    <Input
                      id={`${fieldId}-1`}
                      type="password"
                      value={password}
                      onChange={(event) => setPassword(event.currentTarget.value)}
                      placeholder="At least 12 characters"
                    />
                  </div>
                </DrawerBody>
                <DrawerFooter>
                  <DrawerClose variant="outline" size="sm">
                    Cancel
                  </DrawerClose>
                  <DrawerClose
                    variant="primary"
                    size="sm"
                    disabled={password.length < 4}
                    action={savePassword}
                  >
                    {(state) => (state.pending ? 'Saving…' : 'Update password')}
                  </DrawerClose>
                </DrawerFooter>
              </DrawerContent>
            </Drawer>

            <DrawerClose variant="primary" size="sm">
              Done
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>

      <p role="status" className="m-0 min-h-5 text-center text-xs text-muted-foreground">
        {status}
      </p>
    </div>
  );
}

export { DrawerNestedAccountDemo };

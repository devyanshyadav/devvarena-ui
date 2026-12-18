'use client';

import { useMemo } from 'react';
import { Badge } from '@/components/library/badge';
import { Button } from '@/components/library/button';
import { Label } from '@/components/library/label';
import {
  createPasswordInputController,
  PasswordInput,
  PasswordInputControl,
  PasswordInputToggle,
} from '@/components/library/password-input';

export function PasswordInputStatesDemo() {
  const controller = useMemo(() => createPasswordInputController(), []);

  return (
    <div className="mx-auto w-full max-w-xs space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="password-state-caps">Caps Lock &amp; controller</Label>
        <PasswordInput controller={controller} defaultValue="Sup3rS3cret">
          <PasswordInputControl id="password-state-caps" placeholder="Type with Caps Lock on" />
          <Badge
            status="warning"
            size="xs"
            icon={null}
            className="hidden group-data-[caps-lock]/password-input:inline-flex"
          >
            Caps
          </Badge>
          <PasswordInputToggle />
        </PasswordInput>
        <div className="flex flex-wrap gap-1.5 pt-1">
          <Button
            type="button"
            variant="outline"
            size="xs"
            onClick={() => controller.toggleVisible()}
          >
            Toggle visibility
          </Button>
          <Button type="button" variant="ghost" size="xs" onClick={() => controller.clear()}>
            Clear
          </Button>
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="password-state-invalid">Invalid</Label>
        <PasswordInput defaultValue="1234">
          <PasswordInputControl id="password-state-invalid" aria-invalid="true" />
          <PasswordInputToggle />
        </PasswordInput>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="password-state-disabled">Disabled</Label>
        <PasswordInput disabled defaultValue="locked-value">
          <PasswordInputControl id="password-state-disabled" />
          <PasswordInputToggle />
        </PasswordInput>
      </div>
    </div>
  );
}

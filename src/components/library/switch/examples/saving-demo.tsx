'use client';

import { Field, FieldLabel } from '@ui-sdk/react/field';
import { useRef, useState } from 'react';
import { LoaderIcon } from '@/components/library/soft-icons';
import { createSwitchController, Switch, SwitchThumb } from '@/components/library/switch';

function SwitchSavingDemo() {
  const [controller] = useState(() => createSwitchController());
  const [saving, setSaving] = useState(false);
  const pending = useRef(false);

  return (
    <Field className="flex min-h-11 items-center gap-3 text-sm font-medium">
      <Switch
        controller={controller}
        aria-busy={saving}
        onCheckedChange={async (next, details) => {
          if (details.reason === 'imperative') return;
          details.cancel();
          if (pending.current) return;
          pending.current = true;
          setSaving(true);
          await new Promise<void>((resolve) => setTimeout(resolve, 700));
          controller.setChecked(next);
          pending.current = false;
          setSaving(false);
        }}
      >
        <SwitchThumb render={<span className="grid place-items-center" />}>
          {saving && (
            <LoaderIcon aria-hidden="true" className="size-3.5 motion-safe:animate-spin" />
          )}
        </SwitchThumb>
      </Switch>
      <FieldLabel>{saving ? 'Saving sync setting…' : 'Sync across devices'}</FieldLabel>
    </Field>
  );
}

export { SwitchSavingDemo };

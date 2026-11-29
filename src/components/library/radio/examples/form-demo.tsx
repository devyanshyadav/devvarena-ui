'use client';

import { Field, FieldError, FieldLabel } from '@ui-sdk/react/field';
import { useId, useState } from 'react';
import { Button } from '@/components/library/button';
import { Label } from '@/components/library/label';
import { Radio, RadioGroup, RadioIndicator } from '@/components/library/radio';

function RadioFormDemo() {
  const id = useId();
  const [saved, setSaved] = useState<string | null>(null);

  return (
    <form
      className="grid w-full max-w-sm gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const channel = new FormData(event.currentTarget).get('channel');
        if (typeof channel === 'string') setSaved(channel);
      }}
      onReset={() => setSaved(null)}
    >
      <Field className="grid gap-3">
        <FieldLabel className="font-medium">Delivery updates</FieldLabel>
        <RadioGroup name="channel" required className="flex gap-4">
          {['Email', 'SMS'].map((channel) => (
            <Label
              key={channel}
              htmlFor={`${id}-${channel}`}
              className="flex items-center gap-2 text-sm"
            >
              <Radio id={`${id}-${channel}`} value={channel}>
                <RadioIndicator />
              </Radio>
              {channel}
            </Label>
          ))}
        </RadioGroup>
        <FieldError match="valueMissing" className="text-sm text-destructive">
          Choose an update channel.
        </FieldError>
      </Field>
      <div className="flex flex-wrap items-center gap-2">
        <Button type="submit">Save channel</Button>
        <Button type="reset" variant="outline">
          Reset channel
        </Button>
      </div>
      {saved && <output className="text-sm text-muted-foreground">Saved: {saved}</output>}
    </form>
  );
}

export { RadioFormDemo };

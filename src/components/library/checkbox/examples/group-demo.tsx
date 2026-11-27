'use client';

import { useId, useState } from 'react';
import { Button } from '@/components/library/button';
import { Checkbox, CheckboxGroup, CheckboxIndicator } from '@/components/library/checkbox';

const channels = [
  { value: 'email', label: 'Email' },
  { value: 'push', label: 'Push notifications' },
  { value: 'digest', label: 'Weekly digest' },
] as const;

type Channel = (typeof channels)[number]['value'];

function CheckboxGroupDemo() {
  const heading = useId();
  const [selected, setSelected] = useState<Channel[]>(['email']);
  const [saved, setSaved] = useState<string | null>(null);

  return (
    <form
      className="grid w-full max-w-sm gap-4 text-sm"
      onSubmit={(event) => {
        event.preventDefault();
        setSaved(new FormData(event.currentTarget).getAll('channels').join(', '));
      }}
      onReset={() => {
        setSelected(['email']);
        setSaved(null);
      }}
    >
      <p id={heading} className="font-medium">
        Notification channels
      </p>
      <CheckboxGroup
        aria-labelledby={heading}
        name="channels"
        required
        value={selected}
        onValueChange={setSelected}
        allValues={channels.map(({ value }) => value)}
        className="grid gap-3"
      >
        <label
          htmlFor={`${heading}-all`}
          className="flex cursor-pointer items-center gap-2 border-b border-border pb-3"
        >
          <Checkbox id={`${heading}-all`} parent>
            <CheckboxIndicator />
          </Checkbox>
          Select all channels
        </label>
        {channels.map(({ value, label }) => (
          <label
            htmlFor={`${heading}-${value}`}
            key={value}
            className="flex cursor-pointer items-center gap-2"
          >
            <Checkbox id={`${heading}-${value}`} value={value}>
              <CheckboxIndicator />
            </Checkbox>
            {label}
          </label>
        ))}
      </CheckboxGroup>
      <div className="flex flex-wrap items-center gap-2">
        <Button type="submit">Save channels</Button>
        <Button type="reset" variant="outline">
          Reset channels
        </Button>
      </div>
      {saved !== null && <output className="text-muted-foreground">Saved: {saved}</output>}
    </form>
  );
}

export { CheckboxGroupDemo };

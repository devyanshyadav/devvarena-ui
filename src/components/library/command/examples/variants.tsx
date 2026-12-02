'use client';

import { useId, useState } from 'react';
import { Button } from '@/components/library/button';
import {
  Command,
  CommandEmpty,
  CommandInput,
  type CommandInputProps,
  CommandItem,
  CommandItemIcon,
  CommandItemText,
  CommandList,
} from '@/components/library/command';
import { DvFolder, DvRocket, DvSearch, DvSettings } from '@/components/library/dv-icons';
import { Label, type LabelVariant } from '@/components/library/label';

const variants: { value: CommandInputProps['variant']; label: string }[] = [
  { value: 'filled', label: 'Filled' },
  { value: 'outline', label: 'Outline' },
  { value: 'ghost', label: 'Ghost' },
  { value: 'underline', label: 'Underline' },
];

const labelVariants: { value: LabelVariant; label: string }[] = [
  { value: 'standard', label: 'Standard' },
  { value: 'floating', label: 'Floating' },
  { value: 'wave', label: 'Wave' },
];

function CommandVariantsDemo() {
  const fieldId = useId();
  const [variant, setVariant] = useState<CommandInputProps['variant']>('outline');
  const [labelVariant, setLabelVariant] = useState<LabelVariant>('floating');

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-3">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {variants.map((item) => (
          <Button
            key={item.value}
            size="xs"
            variant={variant === item.value ? 'primary' : 'outline'}
            onClick={() => setVariant(item.value)}
          >
            {item.label}
          </Button>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {labelVariants.map((item) => (
          <Button
            key={item.value}
            size="xs"
            variant={labelVariant === item.value ? 'secondary' : 'ghost'}
            onClick={() => setLabelVariant(item.value)}
          >
            {item.label} label
          </Button>
        ))}
      </div>

      <div className="w-full rounded-lg border border-border bg-card p-3 shadow-sm">
        <Command>
          <div className="relative grid w-full min-w-0 gap-2">
            <Label
              htmlFor={`${fieldId}-1`}
              variant={labelVariant}
              className={variant === 'underline' ? 'start-6' : 'start-8'}
            >
              {'Search commands'}
            </Label>
            <CommandInput
              id={`${fieldId}-1`}
              variant={variant}
              icon={<DvSearch />}
              placeholder="Type a command…"
            />
          </div>
          <CommandEmpty>No matching commands.</CommandEmpty>
          <CommandList>
            <CommandItem value="Projects">
              <CommandItemIcon>
                <DvFolder />
              </CommandItemIcon>
              <CommandItemText>Projects</CommandItemText>
            </CommandItem>
            <CommandItem value="Deployments">
              <CommandItemIcon>
                <DvRocket />
              </CommandItemIcon>
              <CommandItemText>Deployments</CommandItemText>
            </CommandItem>
            <CommandItem value="Settings">
              <CommandItemIcon>
                <DvSettings />
              </CommandItemIcon>
              <CommandItemText>Settings</CommandItemText>
            </CommandItem>
          </CommandList>
        </Command>
      </div>
    </div>
  );
}

export { CommandVariantsDemo };

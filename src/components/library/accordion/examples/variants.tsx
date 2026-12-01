'use client';

import { useState } from 'react';
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/components/library/accordion';
import { DvFolder, DvSliders, DvUsers } from '@/components/library/dv-icons';
import { Label } from '@/components/library/label';
import { Switch } from '@/components/library/switch';

const topics = [
  {
    id: 'members',
    title: 'Workspace members',
    detail: 'Invite teammates, manage SSO seats, and set default workspace roles.',
    icon: DvUsers,
  },
  {
    id: 'files',
    title: 'Shared files',
    detail: 'Browse documents, design assets, and release artifacts shared with your team.',
    icon: DvFolder,
  },
  {
    id: 'settings',
    title: 'Project settings',
    detail: 'Update environment variables, branch protections, and deploy notifications.',
    icon: DvSliders,
  },
] as const;

function AccordionVariantsDemo() {
  const [slidingHighlight, setSlidingHighlight] = useState(true);

  return (
    <div className="grid w-full max-w-2xl gap-5">
      <div className="flex items-center justify-end gap-2">
        <Label htmlFor="accordion-sliding-highlight" className="text-xs text-muted-foreground">
          Sliding highlight
        </Label>
        <Switch
          id="accordion-sliding-highlight"
          size="xs"
          checked={slidingHighlight}
          onCheckedChange={setSlidingHighlight}
        />
      </div>
      <div className="grid items-start gap-6 sm:grid-cols-2">
        {(['flush', 'outline', 'pill', 'grouped'] as const).map((variant) => (
          <div key={variant} className="grid min-w-0 gap-2">
            <span className="text-xs font-medium capitalize text-muted-foreground">{variant}</span>
            <Accordion
              aria-label={`${variant} workspace topics`}
              variant={variant}
              slidingHighlight={slidingHighlight}
              defaultValue={['members']}
            >
              {topics.map(({ id, title, detail, icon: Icon }) => (
                <AccordionItem key={id} value={id}>
                  <AccordionHeader>
                    <AccordionTrigger>
                      <span className="flex items-center gap-3">
                        <Icon className="size-4 shrink-0 text-muted-foreground" />
                        <span>{title}</span>
                      </span>
                    </AccordionTrigger>
                  </AccordionHeader>
                  <AccordionPanel>{detail}</AccordionPanel>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        ))}
      </div>
    </div>
  );
}

export { AccordionVariantsDemo };

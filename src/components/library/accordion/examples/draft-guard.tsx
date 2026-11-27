'use client';

import { useState } from 'react';
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
  createAccordionController,
} from '@/components/library/accordion';
import { Badge } from '@/components/library/badge';
import { Button } from '@/components/library/button';
import {
  CreditCardIcon,
  LockIcon,
  MessageIcon,
  ShieldCheckIcon,
} from '@/components/library/soft-icons';
import { Switch } from '@/components/library/switch';
import { Textarea } from '@/components/library/textarea';

type Section = 'reply' | 'security' | 'billing';

function AccordionDraftGuardDemo() {
  const [value, setValue] = useState<Section[]>(['reply']);
  const [lockReply, setLockReply] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [controller] = useState(() => createAccordionController<Section>());

  return (
    <div className="grid w-full max-w-lg gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          <Button size="xs" variant="outline" onClick={() => controller.openAll()}>
            Expand all
          </Button>
          <Button size="xs" variant="outline" onClick={() => controller.closeAll()}>
            Collapse all
          </Button>
          <Button size="xs" variant="ghost" onClick={() => controller.focus('security')}>
            Focus security
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="accordion-lock-reply" className="text-xs text-muted-foreground">
            Lock draft open
          </label>
          <Switch
            id="accordion-lock-reply"
            size="xs"
            checked={lockReply}
            onCheckedChange={(checked) => {
              setLockReply(checked);
              setNotice(null);
            }}
          />
        </div>
      </div>

      <Accordion
        aria-label="Support ticket sections"
        variant="grouped"
        multiple
        value={value}
        onValueChange={setValue}
        controller={controller}
      >
        <AccordionItem
          value="reply"
          onOpenChange={(open, details) => {
            if (!open && lockReply) {
              details.cancel();
              setNotice('Draft is locked open — toggle “Lock draft open” off to collapse it.');
              return;
            }
            setNotice(null);
          }}
        >
          <AccordionHeader>
            <AccordionTrigger leadingIcon={<MessageIcon />}>
              <span className="flex items-center gap-2">
                Reply draft
                {lockReply && (
                  <Badge variant="soft" status="warning" size="xs" icon={<LockIcon />}>
                    Locked
                  </Badge>
                )}
              </span>
            </AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel keepMounted>
            <div className="grid gap-2">
              <Textarea
                rows={3}
                placeholder="Type a draft, collapse this section, and reopen — keepMounted preserves your text…"
              />
              {notice && (
                <Badge status="warning" variant="soft" size="xs">
                  {notice}
                </Badge>
              )}
            </div>
          </AccordionPanel>
        </AccordionItem>

        <AccordionItem value="security">
          <AccordionHeader>
            <AccordionTrigger leadingIcon={<ShieldCheckIcon />}>
              Audit &amp; escalation log
            </AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>
            Ticket assigned to Infrastructure On-Call · SLA target 2h remaining.
          </AccordionPanel>
        </AccordionItem>

        <AccordionItem value="billing" disabled>
          <AccordionHeader>
            <AccordionTrigger leadingIcon={<CreditCardIcon />}>
              Billing overrides (owners only)
            </AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>Only workspace owners can issue invoice credits.</AccordionPanel>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

export { AccordionDraftGuardDemo };

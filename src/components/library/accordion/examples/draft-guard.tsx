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
import { DvCreditCard, DvLock, DvMessage, DvShieldCheck } from '@/components/library/dv-icons';
import { Label } from '@/components/library/label';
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
          <Label htmlFor="accordion-lock-reply" className="text-xs text-muted-foreground">
            Lock draft open
          </Label>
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
            <AccordionTrigger>
              <span className="flex items-center gap-3">
                <DvMessage className="size-4 shrink-0 text-muted-foreground" />
                <span className="flex items-center gap-2">
                  Reply draft
                  {lockReply && (
                    <Badge variant="soft" status="warning" size="xs" icon={<DvLock />}>
                      Locked
                    </Badge>
                  )}
                </span>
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
            <AccordionTrigger>
              <span className="flex items-center gap-3">
                <DvShieldCheck className="size-4 shrink-0 text-muted-foreground" />
                <span>Audit &amp; escalation log</span>
              </span>
            </AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>
            Ticket assigned to Infrastructure On-Call · SLA target 2h remaining.
          </AccordionPanel>
        </AccordionItem>

        <AccordionItem value="billing" disabled>
          <AccordionHeader>
            <AccordionTrigger>
              <span className="flex items-center gap-3">
                <DvCreditCard className="size-4 shrink-0 text-muted-foreground" />
                <span>Billing overrides (owners only)</span>
              </span>
            </AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>Only workspace owners can issue invoice credits.</AccordionPanel>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

export { AccordionDraftGuardDemo };

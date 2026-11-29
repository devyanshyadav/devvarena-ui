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
import { Badge, type BadgeStatus } from '@/components/library/badge';
import { Button } from '@/components/library/button';
import { Checkbox } from '@/components/library/checkbox';
import {
  DvArrowRight,
  DvCheckCircle,
  DvChecklist,
  DvPackage,
  DvShieldCheck,
  DvSparkle,
} from '@/components/library/dv-icons';
import { Label } from '@/components/library/label';
import { Progress, ProgressIndicator, ProgressTrack } from '@/components/library/progress';
import { Separator } from '@/components/library/separator';
import { Switch } from '@/components/library/switch';

type Phase = 'build' | 'checks' | 'canary' | 'ship';

const initialChecks = [
  { id: 'unit', label: 'Unit & accessibility suite (412 passed)', done: true },
  { id: 'visual', label: 'Visual diff snapshots approved', done: true },
  { id: 'budget', label: 'Bundle size under 48 kB gzipped', done: false },
];

function AccordionHorizontalDemo({
  initialPhase = 'checks',
}: {
  initialPhase?: 'build' | 'checks' | 'canary' | 'ship';
} = {}) {
  const [controller] = useState(() => createAccordionController<Phase>());
  const [checks, setChecks] = useState(initialChecks);
  const [autoRollback, setAutoRollback] = useState(true);
  const [notifySlack, setNotifySlack] = useState(true);
  const [shipped, setShipped] = useState(false);

  const completedChecks = checks.filter((item) => item.done).length;
  const allChecksDone = completedChecks === checks.length;
  const checkProgress = Math.round((completedChecks / checks.length) * 100);

  const toggleCheck = (id: string, checked: boolean) => {
    setShipped(false);
    setChecks((prev) => prev.map((item) => (item.id === id ? { ...item, done: checked } : item)));
  };

  const railMeta: {
    id: Phase;
    step: string;
    label: string;
    status: BadgeStatus;
    done: boolean;
  }[] = [
    { id: 'build', step: '01', label: 'Build', status: 'success', done: true },
    {
      id: 'checks',
      step: '02',
      label: 'Checks',
      status: allChecksDone ? 'success' : 'progress',
      done: allChecksDone,
    },
    { id: 'canary', step: '03', label: 'Canary', status: 'info', done: autoRollback },
    {
      id: 'ship',
      step: '04',
      label: 'Ship',
      status: shipped ? 'success' : allChecksDone ? 'info' : 'warning',
      done: shipped,
    },
  ];

  return (
    <Accordion
      aria-label="Release pipeline phases"
      orientation="horizontal"
      variant="pill"
      defaultValue={[initialPhase]}
      collapsible={false}
      controller={controller}
      className="h-72 max-w-2xl [--accordion-rail-width:3rem]"
    >
      {railMeta.map(({ id, step, label, done }) => (
        <AccordionItem key={id} value={id}>
          <AccordionHeader>
            <AccordionTrigger
              aria-label={`Phase ${step}: ${label}`}
              className="justify-between py-3"
            >
              <span className="flex flex-col items-center gap-3">
                <span className="font-mono text-xs tabular-nums text-muted-foreground">{step}</span>
                <span className="text-xs font-medium tracking-wide [writing-mode:vertical-rl] rotate-180">
                  {label}
                </span>
              </span>
              {done ? (
                <DvCheckCircle aria-hidden="true" className="size-4 text-primary" />
              ) : (
                <span aria-hidden="true" className="size-1.5 rounded-full bg-muted-foreground/40" />
              )}
            </AccordionTrigger>
          </AccordionHeader>

          <AccordionPanel>
            {id === 'build' && (
              <div className="flex h-full flex-col justify-between gap-3">
                <div className="grid gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 font-medium text-foreground">
                      <DvPackage aria-hidden="true" className="size-4 text-primary" />
                      01 · Production Build
                    </span>
                    <Badge status="success" size="xs">
                      Passed · 42s
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Compiled immutable artifact for{' '}
                    <code className="font-mono text-foreground">v2.4.0</code> from branch{' '}
                    <code className="font-mono text-foreground">main</code>.
                  </p>
                  <div className="grid grid-cols-2 gap-2 rounded-lg border border-border bg-muted/40 p-2.5 text-xs">
                    <div>
                      <span className="block text-muted-foreground">Commit</span>
                      <span className="font-mono font-medium text-foreground">4a9c2e8</span>
                    </div>
                    <div>
                      <span className="block text-muted-foreground">Bundle</span>
                      <span className="font-medium text-foreground">44.2 kB gzip</span>
                    </div>
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button size="xs" variant="secondary" onClick={() => controller.open('checks')}>
                    Next: Checks
                    <DvArrowRight aria-hidden="true" className="size-3.5 rtl:rotate-180" />
                  </Button>
                </div>
              </div>
            )}

            {id === 'checks' && (
              <div className="flex h-full flex-col justify-between gap-3">
                <div className="grid gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 font-medium text-foreground">
                      <DvChecklist aria-hidden="true" className="size-4 text-primary" />
                      02 · Pre-Flight Checks
                    </span>
                    <Badge status={allChecksDone ? 'success' : 'progress'} size="xs">
                      {completedChecks}/{checks.length} done
                    </Badge>
                  </div>
                  <Progress value={checkProgress} size="xs" aria-label="Checklist completion">
                    <ProgressTrack>
                      <ProgressIndicator />
                    </ProgressTrack>
                  </Progress>
                  <div className="grid gap-2 pt-0.5">
                    {checks.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-2 text-xs text-foreground"
                      >
                        <Checkbox
                          id={`check-${item.id}`}
                          size="xs"
                          checked={item.done}
                          onCheckedChange={(checked) => toggleCheck(item.id, Boolean(checked))}
                        />
                        <Label
                          htmlFor={`check-${item.id}`}
                          className={`cursor-pointer ${item.done ? 'text-muted-foreground line-through' : ''}`}
                        >
                          {item.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button size="xs" variant="secondary" onClick={() => controller.open('canary')}>
                    Next: Canary
                    <DvArrowRight aria-hidden="true" className="size-3.5 rtl:rotate-180" />
                  </Button>
                </div>
              </div>
            )}

            {id === 'canary' && (
              <div className="flex h-full flex-col justify-between gap-3">
                <div className="grid gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 font-medium text-foreground">
                      <DvShieldCheck aria-hidden="true" className="size-4 text-primary" />
                      03 · Canary Guardrails
                    </span>
                    <Badge status="info" size="xs">
                      10% traffic
                    </Badge>
                  </div>
                  <div className="grid gap-2.5 rounded-lg border border-border bg-muted/40 p-3">
                    <div className="flex items-center justify-between gap-3">
                      <Label
                        htmlFor="canary-rollback"
                        className="text-xs font-medium text-foreground"
                      >
                        Auto-rollback on 5xx spike
                      </Label>
                      <Switch
                        id="canary-rollback"
                        size="xs"
                        checked={autoRollback}
                        onCheckedChange={setAutoRollback}
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between gap-3">
                      <Label htmlFor="canary-slack" className="text-xs font-medium text-foreground">
                        Post rollout metrics to #releases
                      </Label>
                      <Switch
                        id="canary-slack"
                        size="xs"
                        checked={notifySlack}
                        onCheckedChange={setNotifySlack}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button size="xs" variant="secondary" onClick={() => controller.open('ship')}>
                    Next: Ship
                    <DvArrowRight aria-hidden="true" className="size-3.5 rtl:rotate-180" />
                  </Button>
                </div>
              </div>
            )}

            {id === 'ship' && (
              <div className="flex h-full flex-col justify-between gap-3">
                <div className="grid gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 font-medium text-foreground">
                      <DvSparkle aria-hidden="true" className="size-4 text-primary" />
                      04 · Release v2.4.0
                    </span>
                    <Badge
                      status={shipped ? 'success' : allChecksDone ? 'info' : 'warning'}
                      size="xs"
                    >
                      {shipped ? 'Live' : allChecksDone ? 'Ready' : 'Blocked'}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {shipped
                      ? 'v2.4.0 is live across all regions with canary telemetry healthy.'
                      : allChecksDone
                        ? `All ${checks.length} pre-flight checks passed. Auto-rollback is ${autoRollback ? 'enabled' : 'disabled'}.`
                        : `Complete the remaining pre-flight check in Phase 02 before promoting to production.`}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-end gap-2">
                  {!allChecksDone ? (
                    <Button size="xs" variant="outline" onClick={() => controller.open('checks')}>
                      Review Checks
                    </Button>
                  ) : (
                    <Button
                      size="xs"
                      variant={shipped ? 'outline' : 'primary'}
                      onClick={() => setShipped((prev) => !prev)}
                    >
                      {shipped ? 'Rollback v2.4.0' : 'Deploy v2.4.0'}
                    </Button>
                  )}
                </div>
              </div>
            )}
          </AccordionPanel>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export { AccordionHorizontalDemo };

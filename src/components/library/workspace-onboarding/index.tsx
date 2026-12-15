'use client';

import confetti from 'canvas-confetti';
import {
  ArrowRight,
  Check,
  ClipboardCheck,
  Folder,
  Loader2,
  ShieldCheck,
  User,
} from 'lucide-react';
import { useId, useRef, useState } from 'react';
import { Badge } from '@/components/library/badge';
import { Button } from '@/components/library/button';
import { Card, CardContent } from '@/components/library/card';
import {
  Clipboard,
  ClipboardIcon,
  ClipboardLabel,
  ClipboardTrigger,
} from '@/components/library/clipboard';
import { Field, FieldDescription, FieldLabel } from '@/components/library/field';
import { IconTile } from '@/components/library/icon-tile';
import { Input } from '@/components/library/input';
import { InputGroup, InputGroupItem } from '@/components/library/input-group';
import { Label } from '@/components/library/label';
import { Progress, ProgressTrack } from '@/components/library/progress';
import {
  Select,
  SelectContent,
  SelectField,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/library/select';
import { Separator } from '@/components/library/separator';
import { Switch, SwitchThumb } from '@/components/library/switch';
import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineItem,
  TimelineMarker,
} from '@/components/library/timeline';
import {
  TokenInput,
  TokenInputEditor,
  type TokenInputValue,
} from '@/components/library/token-input';
import {
  TriggerMenu,
  TriggerMenuContent,
  type TriggerMenuDataItem,
  TriggerMenuItem,
  TriggerMenuList,
} from '@/components/library/trigger-menu';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';
import { concentricRadius, slidingHighlight } from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const steps = [
  { title: 'Your profile', description: 'Name, email, and role', icon: User },
  { title: 'Workspace', description: 'URL slug and data region', icon: Folder },
  { title: 'Team & security', description: 'Invites and access policy', icon: ShieldCheck },
  { title: 'Review & launch', description: 'Confirm workspace settings', icon: ClipboardCheck },
] as const;

const roles = [
  { value: 'engineering', label: 'Engineering' },
  { value: 'product', label: 'Product' },
  { value: 'design', label: 'Design' },
  { value: 'operations', label: 'Operations' },
];

const regions = [
  { value: 'us-east', label: 'US East (Virginia)' },
  { value: 'eu-central', label: 'EU Central (Frankfurt)' },
  { value: 'ap-south', label: 'Asia Pacific (Singapore)' },
];

const suggestedTeammates = [
  { value: 'alex@acme.co', label: 'Alex Morgan' },
  { value: 'sam@acme.co', label: 'Sam Rivera' },
  { value: 'casey@acme.co', label: 'Casey Chen' },
];

const personalDomains = new Set([
  'gmail.com',
  'yahoo.com',
  'outlook.com',
  'hotmail.com',
  'icloud.com',
]);

type WorkspaceDetails = {
  name: string;
  email: string;
  role: string;
  workspace: string;
  slug: string;
  region: string;
  invites: TokenInputValue;
  enforceSso: boolean;
  auditLog: boolean;
};

type WorkspaceOnboardingProps = {
  onComplete?: (details: WorkspaceDetails) => void;
  className?: string;
};

const initialDetails: WorkspaceDetails = {
  name: '',
  email: '',
  role: 'engineering',
  workspace: '',
  slug: '',
  region: 'us-east',
  invites: [],
  enforceSso: true,
  auditLog: true,
};

function toSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function formatInvites(invites: TokenInputValue) {
  return invites
    .map((entry) => (typeof entry === 'string' ? entry.trim() : entry.label || entry.value))
    .filter(Boolean);
}

function parseEmailDomain(email: string) {
  const parts = email.trim().toLowerCase().split('@');
  if (parts.length !== 2 || !parts[1].includes('.')) return null;
  return parts[1];
}

function toBrandName(domain: string) {
  const root = domain.split('.')[0] || '';
  return root ? root.charAt(0).toUpperCase() + root.slice(1) : '';
}

function focusStepHeading(heading: HTMLHeadingElement | null) {
  heading?.focus({ preventScroll: true });
}

function WorkspaceOnboarding({ onComplete, className }: WorkspaceOnboardingProps) {
  const ssoId = useId();
  const auditId = useId();
  const editedRef = useRef({ workspace: false, slug: false });
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const cardRef = useRef<HTMLElement>(null);

  const [flow, setFlow] = useState<{
    step: number;
    furthest: number;
    direction: 'forward' | 'back' | null;
    provisioningStage: number | null;
  }>({ step: -1, furthest: 0, direction: null, provisioningStage: null });
  const [details, setDetails] = useState<WorkspaceDetails>(initialDetails);

  const { step, furthest, direction, provisioningStage } = flow;
  const complete = step === steps.length;
  const provisioning = provisioningStage !== null;
  const current = steps[step];
  const HeaderIcon = complete ? Check : (current?.icon ?? Folder);
  const inviteList = formatInvites(details.invites);
  const regionLabel = regions.find((r) => r.value === details.region)?.label ?? details.region;
  const roleLabel = roles.find((r) => r.value === details.role)?.label ?? details.role;
  const emailDomain = parseEmailDomain(details.email);
  const isPersonalEmail = emailDomain ? personalDomains.has(emailDomain) : false;
  const activeSlug = details.slug || toSlug(details.workspace) || 'your-workspace';
  const workspaceUrl = `https://app.acme.co/${activeSlug}`;

  const { containerRef, highlightStyle } = useSlidingHighlight({
    disabled: step < 0 || complete || provisioning,
    itemSelector: '[data-onboarding-step]:not(:disabled):not([aria-current])',
  });

  function clearTimers() {
    for (const id of timersRef.current) clearTimeout(id);
    timersRef.current = [];
  }

  function goTo(next: number) {
    if (next === step || provisioning) return;
    setFlow((prev) => ({
      ...prev,
      step: next,
      direction: next < prev.step ? 'back' : 'forward',
    }));
  }

  function startProvisioning() {
    clearTimers();
    setFlow((prev) => ({ ...prev, provisioningStage: 0, direction: 'forward' }));
    [1, 2, 3].forEach((stage, i) => {
      timersRef.current.push(
        setTimeout(
          () => {
            setFlow((prev) => ({ ...prev, provisioningStage: stage }));
          },
          (i + 1) * 420,
        ),
      );
    });
    timersRef.current.push(
      setTimeout(() => {
        setFlow({
          step: steps.length,
          furthest: steps.length,
          direction: 'forward',
          provisioningStage: null,
        });
        onComplete?.(details);
        confetti({
          particleCount: 70,
          spread: 65,
          origin: { y: 0.6 },
          disableForReducedMotion: true,
        });
      }, 1550),
    );
  }

  function advance() {
    const next = step + 1;
    if (next === steps.length) {
      startProvisioning();
      return;
    }
    setFlow((prev) => ({
      ...prev,
      step: next,
      furthest: Math.max(prev.furthest, next),
      direction: 'forward',
    }));
  }

  function resetFlow() {
    clearTimers();
    editedRef.current = { workspace: false, slug: false };
    setDetails(initialDetails);
    setFlow({ step: 0, furthest: 0, direction: 'back', provisioningStage: null });
  }

  const provisioningTasks = [
    `Reserving app.acme.co/${activeSlug}`,
    `Configuring ${regionLabel} residency`,
    inviteList.length > 0
      ? `Sending ${inviteList.length} team ${inviteList.length === 1 ? 'invite' : 'invites'}`
      : 'Applying workspace security policy',
  ];

  return (
    <Card
      ref={cardRef}
      onPointerMove={(event) => {
        const el = cardRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        el.style.setProperty('--my', `${event.clientY - rect.top}px`);
        el.style.setProperty('--glow-o', '1');
      }}
      onPointerLeave={() => {
        cardRef.current?.style.setProperty('--glow-o', '0');
      }}
      className={cn('@container mx-auto h-[38rem] max-w-5xl overflow-hidden', className)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_oklab,var(--border)_40%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--border)_40%,transparent)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_52%_48%_at_100%_0%,black_0%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[var(--glow-o,0)] transition-opacity duration-300 motion-reduce:hidden bg-[radial-gradient(280px_circle_at_var(--mx,80%)_var(--my,15%),color-mix(in_oklab,var(--primary)_3%,transparent)_0%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[var(--glow-o,0)] transition-opacity duration-300 motion-reduce:hidden bg-[linear-gradient(to_right,color-mix(in_oklab,var(--primary)_10%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--primary)_10%,transparent)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(210px_circle_at_var(--mx,80%)_var(--my,15%),black_0%,transparent_100%)]"
      />
      <div className="relative z-10 grid h-full min-h-0 flex-1 min-w-0 grid-rows-[auto_minmax(0,1fr)] gap-2 @2xl:grid-cols-[16rem_minmax(0,1fr)] @2xl:grid-rows-none">
        <nav
          aria-label="Onboarding steps"
          className={cn(concentricRadius, 'grid content-start gap-2 bg-muted/50 p-5 @2xl:gap-6')}
        >
          <p className="hidden text-sm font-semibold @2xl:block">Workspace setup</p>
          <div
            ref={containerRef}
            className="relative isolate w-full min-w-0 [--concentric-inset:0px]"
          >
            <span aria-hidden="true" className={slidingHighlight} style={highlightStyle} />
            {(['horizontal', 'vertical'] as const).map((orientation) => (
              <Timeline
                key={orientation}
                aria-label="Setup milestones"
                orientation={orientation}
                className={cn(
                  '[--timeline-gap:0.5rem] [--timeline-row-gap:0.5rem]',
                  orientation === 'horizontal'
                    ? '@2xl:data-[orientation=horizontal]:hidden'
                    : 'hidden @2xl:block',
                )}
              >
                {steps.map(({ title, description, icon: Icon }, index) => {
                  const done = index < furthest;
                  return (
                    <TimelineItem
                      key={title}
                      value={title}
                      className="data-[orientation=horizontal]:min-w-0 data-[orientation=horizontal]:flex-1 data-[orientation=horizontal]:gap-y-1 data-[orientation=horizontal]:pe-0"
                      status={index === step ? 'current' : done ? 'complete' : 'upcoming'}
                    >
                      <TimelineMarker
                        variant="plain"
                        className="relative data-[orientation=horizontal]:justify-self-center"
                      >
                        <IconTile
                          size="sm"
                          variant={index === step ? 'primary' : done ? 'secondary' : 'tertiary'}
                        >
                          <Icon />
                        </IconTile>
                        {done && (
                          <IconTile
                            size="xs"
                            variant="primary"
                            className="absolute -end-1 -bottom-1 size-4 rounded-full [--icon-size:0.625rem] ring-2 ring-background transition-[opacity,scale,filter] duration-200 ease-out starting:opacity-0 motion-safe:starting:scale-50 motion-safe:starting:blur-[3px] motion-reduce:transition-none"
                          >
                            <Check className="stroke-[3]" />
                          </IconTile>
                        )}
                      </TimelineMarker>
                      <TimelineConnector className="data-[orientation=horizontal]:start-[calc(50%+1.25rem)] data-[orientation=horizontal]:end-[calc(-50%+1.25rem)]" />
                      <TimelineContent className="py-0">
                        <Button
                          type="button"
                          variant="ghost"
                          data-onboarding-step=""
                          aria-current={index === step ? 'step' : undefined}
                          aria-label={done ? `${title}, completed` : title}
                          disabled={index > furthest || step < 0 || complete || provisioning}
                          className={cn(
                            concentricRadius,
                            'relative h-auto min-h-8 w-full min-w-0 justify-start whitespace-normal px-2 py-1 text-start hover:bg-transparent aria-[current=step]:bg-background @max-2xl:justify-center @max-2xl:px-1 @max-2xl:text-center @max-2xl:text-xs',
                          )}
                          onClick={() => goTo(index)}
                        >
                          <span className="grid min-w-0">
                            <span>{title}</span>
                            <span className="hidden text-xs font-normal text-muted-foreground @2xl:block">
                              {description}
                            </span>
                          </span>
                        </Button>
                      </TimelineContent>
                    </TimelineItem>
                  );
                })}
              </Timeline>
            ))}
          </div>
        </nav>

        <CardContent className="relative grid h-full min-h-0 min-w-0 place-items-center overflow-y-auto px-3 pt-10 pb-5 @2xl:px-8 @2xl:pt-12 @2xl:pb-8">
          <Progress
            aria-label="Setup progress"
            className="absolute end-4 top-4 z-10 w-24 @2xl:end-8"
            size="xs"
            variant="segmented"
            value={(furthest / steps.length) * 100}
          >
            <ProgressTrack segments={steps.length} />
          </Progress>

          <div className="relative z-10 grid w-full min-w-0 max-w-md">
            <div
              key={provisioning ? 'provisioning' : step}
              className={cn(
                'grid w-full min-w-0 gap-5',
                direction &&
                  'motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-250 motion-safe:ease-out',
                direction === 'forward' &&
                  'motion-safe:slide-in-from-right-3 rtl:motion-safe:slide-in-from-left-3',
                direction === 'back' &&
                  'motion-safe:slide-in-from-left-3 rtl:motion-safe:slide-in-from-right-3',
              )}
            >
              <header className="grid gap-2">
                <IconTile size="lg" variant="tertiary" className="mb-1 border border-border/50">
                  {provisioning ? (
                    <Loader2 className="animate-spin motion-reduce:animate-none" />
                  ) : (
                    <HeaderIcon />
                  )}
                </IconTile>
                <h2
                  ref={direction ? focusStepHeading : undefined}
                  tabIndex={-1}
                  className="text-2xl font-semibold tracking-tight outline-none"
                >
                  {provisioning
                    ? 'Provisioning workspace…'
                    : complete
                      ? 'Workspace ready'
                      : (current?.title ?? 'Set up your workspace')}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {provisioning
                    ? 'Setting up your isolated environment and access policies.'
                    : complete
                      ? `${details.workspace} is live in ${regionLabel}. Share the workspace URL below to invite your team.`
                      : (current?.description ??
                        'Configure your team profile, URL slug, data residency, and security policy in under a minute.')}
                </p>
              </header>

              {provisioning && (
                <div className="grid gap-3 rounded-lg border border-border bg-muted/40 p-4">
                  {provisioningTasks.map((label, idx) => {
                    const done = (provisioningStage ?? 0) > idx;
                    const active = (provisioningStage ?? 0) === idx;
                    return (
                      <div key={label} className="flex items-center gap-3 text-sm">
                        <IconTile
                          size="xs"
                          variant={done ? 'primary' : active ? 'secondary' : 'tertiary'}
                        >
                          {done ? (
                            <Check />
                          ) : active ? (
                            <Loader2 className="animate-spin motion-reduce:animate-none" />
                          ) : (
                            <span className="size-1.5 rounded-full bg-current" />
                          )}
                        </IconTile>
                        <span className={done ? 'text-foreground' : 'text-muted-foreground'}>
                          {label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}

              {!provisioning && step < 0 && (
                <>
                  <Separator />
                  <Button type="button" onClick={advance}>
                    Get started <ArrowRight aria-hidden="true" />
                  </Button>
                </>
              )}

              {!provisioning && current && (
                <form
                  className="grid w-full min-w-0 gap-4"
                  onSubmit={(event) => {
                    event.preventDefault();
                    advance();
                  }}
                >
                  {step === 0 && (
                    <>
                      <Field name="name" className="w-full min-w-0">
                        <FieldLabel>Full name</FieldLabel>
                        <Input
                          placeholder="Maya Lin"
                          autoComplete="name"
                          required
                          pattern=".*\S.*"
                          value={details.name}
                          onChange={(event) => setDetails({ ...details, name: event.target.value })}
                        />
                      </Field>
                      <Field name="email" className="w-full min-w-0">
                        <FieldLabel>Work email</FieldLabel>
                        <Input
                          type="email"
                          placeholder="maya@acme.co"
                          autoComplete="email"
                          required
                          value={details.email}
                          onChange={(event) => {
                            const email = event.target.value;
                            const domain = parseEmailDomain(email);
                            const suggested =
                              domain && !personalDomains.has(domain) ? toBrandName(domain) : '';
                            setDetails((prev) => ({
                              ...prev,
                              email,
                              workspace:
                                !editedRef.current.workspace && suggested
                                  ? suggested
                                  : prev.workspace,
                              slug:
                                !editedRef.current.slug && !editedRef.current.workspace && suggested
                                  ? toSlug(suggested)
                                  : prev.slug,
                            }));
                          }}
                        />
                        {isPersonalEmail ? (
                          <FieldDescription>
                            Personal email detected — you can still create a workspace.
                          </FieldDescription>
                        ) : emailDomain ? (
                          <FieldDescription>
                            Detected organization domain: @{emailDomain}
                          </FieldDescription>
                        ) : null}
                      </Field>
                      <SelectField className="w-full min-w-0 max-w-none">
                        <Select
                          items={roles}
                          name="role"
                          presentation="auto"
                          value={details.role}
                          onValueChange={(value) => {
                            if (value) setDetails((prev) => ({ ...prev, role: value }));
                          }}
                        >
                          <SelectLabel>Primary role</SelectLabel>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Choose your role" />
                          </SelectTrigger>
                          <SelectContent align="start" alignItemWithTrigger={false}>
                            {roles.map((item) => (
                              <SelectItem key={item.value} value={item.value}>
                                <SelectItemText>{item.label}</SelectItemText>
                                <SelectItemIndicator />
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </SelectField>
                    </>
                  )}

                  {step === 1 && (
                    <>
                      <Field name="workspace" className="w-full min-w-0">
                        <FieldLabel>Workspace name</FieldLabel>
                        <Input
                          placeholder="Acme Product"
                          autoComplete="organization"
                          required
                          pattern=".*\S.*"
                          value={details.workspace}
                          onChange={(event) => {
                            const workspace = event.target.value;
                            editedRef.current.workspace = true;
                            setDetails({
                              ...details,
                              workspace,
                              slug: editedRef.current.slug ? details.slug : toSlug(workspace),
                            });
                          }}
                        />
                      </Field>
                      <Field name="slug" className="w-full min-w-0">
                        <FieldLabel>Workspace URL</FieldLabel>
                        <Input
                          placeholder="acme-product"
                          required
                          pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
                          value={details.slug}
                          onChange={(event) => {
                            editedRef.current.slug = true;
                            setDetails({ ...details, slug: toSlug(event.target.value) });
                          }}
                        />
                        <FieldDescription>
                          app.acme.co/{details.slug || 'your-workspace'}
                        </FieldDescription>
                      </Field>
                      <SelectField className="w-full min-w-0 max-w-none">
                        <Select
                          items={regions}
                          name="region"
                          presentation="auto"
                          value={details.region}
                          onValueChange={(value) => {
                            if (value) setDetails({ ...details, region: value });
                          }}
                        >
                          <SelectLabel>Data residency</SelectLabel>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Choose region" />
                          </SelectTrigger>
                          <SelectContent align="start" alignItemWithTrigger={false}>
                            {regions.map((item) => (
                              <SelectItem key={item.value} value={item.value}>
                                <SelectItemText>{item.label}</SelectItemText>
                                <SelectItemIndicator />
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </SelectField>
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <Field name="invites" className="w-full min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <FieldLabel>Invite teammates (optional)</FieldLabel>
                          {inviteList.length > 0 && (
                            <Badge size="xs" status="info" icon={null}>
                              {inviteList.length} added
                            </Badge>
                          )}
                        </div>
                        <TokenInput
                          tokenDeletion="select"
                          value={details.invites}
                          onValueChange={(invites) => setDetails({ ...details, invites })}
                        >
                          <TokenInputEditor placeholder="Type @ to mention teammates or enter emails…" />
                          <TriggerMenu
                            triggers={[{ char: '@', type: 'mention', items: suggestedTeammates }]}
                          >
                            <TriggerMenuContent>
                              <TriggerMenuList>
                                {(state) =>
                                  (state.items as TriggerMenuDataItem[]).map(({ value, label }) => (
                                    <TriggerMenuItem key={value} value={value} label={label} />
                                  ))
                                }
                              </TriggerMenuList>
                            </TriggerMenuContent>
                          </TriggerMenu>
                        </TokenInput>
                        <FieldDescription>
                          Type @ to pick teammates, or add work emails later.
                        </FieldDescription>
                      </Field>
                      <Separator />
                      <div className="grid gap-3">
                        <div className="flex items-center justify-between gap-4 rounded-lg border border-border bg-muted/40 p-3">
                          <div className="grid gap-0.5">
                            <Label htmlFor={ssoId} className="cursor-pointer text-sm font-medium">
                              Enforce domain SSO
                            </Label>
                            <span className="text-xs text-muted-foreground">
                              {emailDomain && !isPersonalEmail
                                ? `Require Google or SAML SSO for @${emailDomain}`
                                : 'Require Google or SAML single sign-on for members'}
                            </span>
                          </div>
                          <Switch
                            id={ssoId}
                            checked={details.enforceSso}
                            onCheckedChange={(enforceSso) => setDetails({ ...details, enforceSso })}
                          >
                            <SwitchThumb />
                          </Switch>
                        </div>
                        <div className="flex items-center justify-between gap-4 rounded-lg border border-border bg-muted/40 p-3">
                          <div className="grid gap-0.5">
                            <Label htmlFor={auditId} className="cursor-pointer text-sm font-medium">
                              90-day audit log
                            </Label>
                            <span className="text-xs text-muted-foreground">
                              Record membership, role, and security policy changes
                            </span>
                          </div>
                          <Switch
                            id={auditId}
                            checked={details.auditLog}
                            onCheckedChange={(auditLog) => setDetails({ ...details, auditLog })}
                          >
                            <SwitchThumb />
                          </Switch>
                        </div>
                      </div>
                    </>
                  )}

                  {step === 3 && (
                    <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-2.5 rounded-lg border border-border bg-muted/40 p-4 text-sm">
                      <dt className="text-muted-foreground">Owner</dt>
                      <dd className="wrap-anywhere font-medium">
                        {details.name} · {roleLabel}
                      </dd>
                      <dt className="text-muted-foreground">Email</dt>
                      <dd className="wrap-anywhere">{details.email}</dd>
                      <dt className="text-muted-foreground">Workspace</dt>
                      <dd className="wrap-anywhere font-medium">
                        {details.workspace} (app.acme.co/{activeSlug})
                      </dd>
                      <dt className="text-muted-foreground">Region</dt>
                      <dd>{regionLabel}</dd>
                      <dt className="text-muted-foreground">Teammates</dt>
                      <dd>
                        {inviteList.length > 0
                          ? `${inviteList.length} invited (${inviteList.join(', ')})`
                          : 'Just you for now'}
                      </dd>
                      <dt className="text-muted-foreground">Security</dt>
                      <dd className="flex flex-wrap gap-1.5">
                        <Badge size="xs" status={details.enforceSso ? 'success' : 'neutral'}>
                          {details.enforceSso ? 'SSO enforced' : 'Password + SSO'}
                        </Badge>
                        <Badge size="xs" status={details.auditLog ? 'info' : 'neutral'}>
                          {details.auditLog ? '90d audit log' : 'Standard logs'}
                        </Badge>
                      </dd>
                    </dl>
                  )}

                  <Separator />
                  <div className="flex flex-wrap justify-between gap-2">
                    <Button type="button" variant="outline" onClick={() => goTo(step - 1)}>
                      Back
                    </Button>
                    <Button type="submit">
                      {step === steps.length - 1 ? 'Launch workspace' : 'Continue'}
                    </Button>
                  </div>
                </form>
              )}

              {!provisioning && complete && (
                <div className="grid gap-4">
                  <Clipboard value={workspaceUrl} resetAfter={3000} className="block w-full">
                    <InputGroup size="sm" aria-label="Workspace invite link">
                      <InputGroupItem grow>
                        <Input
                          aria-label="Workspace URL"
                          value={workspaceUrl}
                          readOnly
                          className="font-mono text-xs"
                        />
                      </InputGroupItem>
                      <InputGroupItem>
                        <ClipboardTrigger size={'sm'}>
                          <ClipboardIcon />
                          <ClipboardLabel idle="Copy link" copied="Copied" />
                        </ClipboardTrigger>
                      </InputGroupItem>
                    </InputGroup>
                  </Clipboard>
                  <Separator />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Button type="button" variant="outline" onClick={resetFlow}>
                      Set up another
                    </Button>
                    <Button type="button" onClick={() => onComplete?.(details)}>
                      Open {details.workspace || 'workspace'} <ArrowRight aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </div>
    </Card>
  );
}

export { type WorkspaceDetails, WorkspaceOnboarding, type WorkspaceOnboardingProps };

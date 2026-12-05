'use client';

import {
  Check,
  Copy,
  History,
  Plus,
  RotateCcw,
  Search,
  Settings2,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Badge } from '@/components/library/badge';
import { Button } from '@/components/library/button';
import { Checkbox } from '@/components/library/checkbox';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/library/dialog';
import { Input } from '@/components/library/input';
import { Label } from '@/components/library/label';
import { Pagination, PaginationList } from '@/components/library/pagination';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/library/select';
import { Separator } from '@/components/library/separator';
import { Slider } from '@/components/library/slider';
import { Switch } from '@/components/library/switch';
import {
  Table,
  TableBody,
  TableCell,
  TableEmpty,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/library/table';
import { Tabs, TabsList, TabsTab, TabsTabLabel } from '@/components/library/tabs';
import { createToaster, ToastRegion } from '@/components/library/toast';

type Environment = 'production' | 'staging' | 'development';
type StatusFilter = 'all' | 'active' | 'inactive';

export type FeatureFlag = {
  id: string;
  key: string;
  name: string;
  description: string;
  owner: string;
  segments: string[];
  enabled: Record<Environment, boolean>;
  rollout: Record<Environment, number>;
  updatedAt: string;
};

type AuditEntry = {
  id: string;
  flagKey: string;
  environment: Environment;
  action: string;
  timestamp: string;
};

const OWNER_STATUS = {
  Payments: 'success',
  Discovery: 'info',
  Billing: 'warning',
  Identity: 'neutral',
  'AI Core': 'info',
} as const;

const ENVIRONMENTS: { value: Environment; label: string }[] = [
  { value: 'production', label: 'Production' },
  { value: 'staging', label: 'Staging' },
  { value: 'development', label: 'Development' },
];

const INITIAL_FLAGS: FeatureFlag[] = [
  {
    id: 'flag-1',
    key: 'checkout.v2_flow',
    name: 'Checkout v2 Flow',
    description: 'Single-page express checkout with saved payment methods.',
    owner: 'Payments',
    segments: ['pro-plan', 'beta-users'],
    enabled: { production: true, staging: true, development: true },
    rollout: { production: 50, staging: 100, development: 100 },
    updatedAt: '2m ago',
  },
  {
    id: 'flag-2',
    key: 'search.semantic_ranker',
    name: 'Semantic Search Ranker',
    description: 'Vector re-ranking for catalog queries.',
    owner: 'Discovery',
    segments: ['all-users'],
    enabled: { production: true, staging: true, development: true },
    rollout: { production: 25, staging: 100, development: 100 },
    updatedAt: '18m ago',
  },
  {
    id: 'flag-3',
    key: 'billing.usage_alerts',
    name: 'Usage Threshold Alerts',
    description: 'Real-time webhook & email alerts at 80% quota.',
    owner: 'Billing',
    segments: ['enterprise'],
    enabled: { production: false, staging: true, development: true },
    rollout: { production: 0, staging: 50, development: 100 },
    updatedAt: '1h ago',
  },
  {
    id: 'flag-4',
    key: 'auth.passkey_signin',
    name: 'Passkey Sign-In',
    description: 'WebAuthn passwordless login for workspace members.',
    owner: 'Identity',
    segments: ['all-users'],
    enabled: { production: true, staging: true, development: true },
    rollout: { production: 100, staging: 100, development: 100 },
    updatedAt: '3h ago',
  },
  {
    id: 'flag-5',
    key: 'ai.smart_summaries',
    name: 'Smart Thread Summaries',
    description: 'Automatic digest generation for long comment threads.',
    owner: 'AI Core',
    segments: ['internal-staff'],
    enabled: { production: false, staging: false, development: true },
    rollout: { production: 0, staging: 0, development: 100 },
    updatedAt: '1d ago',
  },
  {
    id: 'flag-6',
    key: 'webhooks.v3_retries',
    name: 'Exponential Webhook Retries',
    description: 'Jittered backoff with dead-letter queue replay.',
    owner: 'Payments',
    segments: ['enterprise'],
    enabled: { production: true, staging: true, development: true },
    rollout: { production: 100, staging: 100, development: 100 },
    updatedAt: '2d ago',
  },
  {
    id: 'flag-7',
    key: 'edge.image_avif',
    name: 'AVIF Edge Transcoding',
    description: 'Serve AVIF assets to supported browsers automatically.',
    owner: 'Discovery',
    segments: ['all-users'],
    enabled: { production: true, staging: true, development: true },
    rollout: { production: 75, staging: 100, development: 100 },
    updatedAt: '3d ago',
  },
  {
    id: 'flag-8',
    key: 'billing.seat_proration',
    name: 'Instant Seat Proration',
    description: 'Prorate mid-cycle seat additions on invoice.',
    owner: 'Billing',
    segments: ['pro-plan'],
    enabled: { production: false, staging: true, development: true },
    rollout: { production: 0, staging: 100, development: 100 },
    updatedAt: '4d ago',
  },
  {
    id: 'flag-9',
    key: 'auth.session_binding',
    name: 'Strict Session Binding',
    description: 'Bind refresh tokens to device fingerprint.',
    owner: 'Identity',
    segments: ['enterprise', 'internal-staff'],
    enabled: { production: false, staging: false, development: true },
    rollout: { production: 0, staging: 0, development: 50 },
    updatedAt: '5d ago',
  },
];

const PAGE_SIZE = 4;

const INITIAL_AUDIT: AuditEntry[] = [
  {
    id: 'aud-1',
    flagKey: 'checkout.v2_flow',
    environment: 'production',
    action: 'Rollout set to 50%',
    timestamp: '2m ago',
  },
  {
    id: 'aud-2',
    flagKey: 'search.semantic_ranker',
    environment: 'production',
    action: 'Enabled flag (25% rollout)',
    timestamp: '18m ago',
  },
];

function FeatureFlagsConsole() {
  const [env, setEnv] = useState<Environment>('production');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [flags, setFlags] = useState<FeatureFlag[]>(INITIAL_FLAGS);
  const [audit, setAudit] = useState<AuditEntry[]>(INITIAL_AUDIT);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [bulkToaster] = useState(() => createToaster({ duration: Number.POSITIVE_INFINITY }));

  // Create flag dialog state
  const [createOpen, setCreateOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newKey, setNewKey] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newOwner, setNewOwner] = useState('Platform');

  // Inspect/configure flag dialog
  const [editingFlagId, setEditingFlagId] = useState<string | null>(null);
  const [lastEditingFlagId, setLastEditingFlagId] = useState<string | null>(null);
  const editingFlag = useMemo(
    () => flags.find((f) => f.id === (editingFlagId ?? lastEditingFlagId)) ?? null,
    [flags, editingFlagId, lastEditingFlagId],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return flags.filter((f) => {
      const isEnabled = f.enabled[env];
      if (statusFilter === 'active' && !isEnabled) return false;
      if (statusFilter === 'inactive' && isEnabled) return false;
      if (!q) return true;
      return (
        f.name.toLowerCase().includes(q) ||
        f.key.toLowerCase().includes(q) ||
        f.owner.toLowerCase().includes(q) ||
        f.segments.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [flags, query, env, statusFilter]);

  const activeCount = useMemo(() => flags.filter((f) => f.enabled[env]).length, [flags, env]);

  const avgRollout = useMemo(() => {
    if (!flags.length) return 0;
    const sum = flags.reduce((acc, f) => acc + (f.enabled[env] ? f.rollout[env] : 0), 0);
    return Math.round(sum / flags.length);
  }, [flags, env]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageRows = useMemo(
    () => filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE),
    [filtered, currentPage],
  );

  const allFilteredSelected = pageRows.length > 0 && pageRows.every((f) => selectedIds.has(f.id));
  const someFilteredSelected = pageRows.some((f) => selectedIds.has(f.id)) && !allFilteredSelected;

  const logAudit = useCallback(
    (flagKey: string, action: string) => {
      const entry: AuditEntry = {
        id: crypto.randomUUID(),
        flagKey,
        environment: env,
        action,
        timestamp: 'Just now',
      };
      setAudit((prev) => [entry, ...prev.slice(0, 24)]);
    },
    [env],
  );

  const copyKey = (key: string) => {
    navigator.clipboard?.writeText(key);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1500);
  };

  const toggleFlag = (id: string, next: boolean) => {
    const flag = flags.find((flag) => flag.id === id);
    if (!flag) return;
    logAudit(flag.key, next ? 'Enabled flag' : 'Disabled flag');
    setFlags((prev) =>
      prev.map((f) => {
        if (f.id !== id) return f;
        return {
          ...f,
          enabled: { ...f.enabled, [env]: next },
          rollout: {
            ...f.rollout,
            [env]: next && f.rollout[env] === 0 ? 100 : f.rollout[env],
          },
          updatedAt: 'Just now',
        };
      }),
    );
  };

  const updateRollout = (id: string, next: number) => {
    setFlags((prev) =>
      prev.map((f) => {
        if (f.id !== id) return f;
        return {
          ...f,
          enabled: { ...f.enabled, [env]: next > 0 ? true : f.enabled[env] },
          rollout: { ...f.rollout, [env]: next },
          updatedAt: 'Just now',
        };
      }),
    );
  };

  const toggleSelectAll = (checked: boolean) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      for (const f of filtered) {
        if (checked) next.add(f.id);
        else next.delete(f.id);
      }
      return next;
    });
  };

  const toggleSelectRow = (id: string, checked: boolean) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  const bulkSetEnabled = useCallback(
    (nextEnabled: boolean) => {
      setFlags((prev) =>
        prev.map((f) => {
          if (!selectedIds.has(f.id)) return f;
          return {
            ...f,
            enabled: { ...f.enabled, [env]: nextEnabled },
            rollout: {
              ...f.rollout,
              [env]: nextEnabled && f.rollout[env] === 0 ? 100 : f.rollout[env],
            },
            updatedAt: 'Just now',
          };
        }),
      );
      logAudit(`${selectedIds.size} flags`, nextEnabled ? 'Bulk enabled' : 'Bulk disabled');
    },
    [env, logAudit, selectedIds],
  );

  const bulkDelete = useCallback(() => {
    const count = selectedIds.size;
    setFlags((prev) => prev.filter((f) => !selectedIds.has(f.id)));
    setSelectedIds(new Set());
    logAudit(`${count} flags`, 'Bulk deleted');
  }, [logAudit, selectedIds]);

  useEffect(() => {
    const count = selectedIds.size;
    if (count === 0) {
      bulkToaster.dismiss('bulk-selection');
      return;
    }
    const label = `${count} flag${count > 1 ? 's' : ''} selected`;
    bulkToaster.info(label, {
      id: 'bulk-selection',
      duration: Number.POSITIVE_INFINITY,
      description: (
        <div className=" flex flex-wrap items-center gap-1.5">
          <Badge>{count}</Badge>
          <Button size="xs" variant="outline" onClick={() => bulkSetEnabled(true)}>
            Enable
          </Button>
          <Button size="xs" variant="outline" onClick={() => bulkSetEnabled(false)}>
            Disable
          </Button>
          <Button size="xs" variant="destructive-soft" onClick={bulkDelete}>
            <Trash2 aria-hidden="true" className="size-3" />
            Delete
          </Button>
        </div>
      ),
      onDismiss: () => setSelectedIds(new Set()),
    });
  }, [selectedIds.size, bulkToaster, bulkSetEnabled, bulkDelete]);

  const handleCreateFlag = () => {
    const cleanName = newName.trim();
    const cleanKey = newKey.trim() || cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '.');
    if (!cleanName) return;
    const created: FeatureFlag = {
      id: `flag-${Date.now()}`,
      key: cleanKey,
      name: cleanName,
      description: newDesc.trim() || 'Custom feature flag.',
      owner: newOwner.trim() || 'Platform',
      segments: ['all-users'],
      enabled: { production: false, staging: true, development: true },
      rollout: { production: 0, staging: 100, development: 100 },
      updatedAt: 'Just now',
    };
    setFlags((prev) => [created, ...prev]);
    logAudit(created.key, 'Created flag');
    setNewName('');
    setNewKey('');
    setNewDesc('');
    setCreateOpen(false);
  };

  const deleteFlag = (id: string) => {
    const target = flags.find((f) => f.id === id);
    if (!target) return;
    setFlags((prev) => prev.filter((f) => f.id !== id));
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
    logAudit(target.key, 'Deleted flag');
    setEditingFlagId(null);
  };

  const killAllInEnv = () => {
    setFlags((prev) =>
      prev.map((f) => ({
        ...f,
        enabled: { ...f.enabled, [env]: false },
        updatedAt: 'Just now',
      })),
    );
    logAudit('*', `Kill switch triggered (${env})`);
  };

  const resetAll = () => {
    setFlags(INITIAL_FLAGS);
    setAudit(INITIAL_AUDIT);
    setSelectedIds(new Set());
    setQuery('');
    setStatusFilter('all');
  };

  return (
    <div className="w-full max-w-full min-w-0 space-y-3 p-4">
      {/* Console Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <h3 className="text-sm font-semibold text-foreground">Feature Flags</h3>
            <p className="text-xs text-muted-foreground tabular-nums">
              {activeCount} of {flags.length} active · {avgRollout}% avg rollout
            </p>
          </div>
          <Select size="sm" value={env} onValueChange={(v) => setEnv(v as Environment)}>
            <SelectTrigger className="w-36" aria-label="Environment">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {ENVIRONMENTS.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-nowrap items-center gap-2 pe-7">
          <Dialog open={createOpen} onOpenChange={setCreateOpen}>
            <DialogTrigger size="sm" variant="primary">
              <Plus aria-hidden="true" className="size-3.5" />
              New flag
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Create Feature Flag</DialogTitle>
              </DialogHeader>
              <DialogBody className="grid gap-3">
                <div className="grid gap-1.5">
                  <Label htmlFor="flag-name">Name</Label>
                  <Input
                    id="flag-name"
                    size="sm"
                    placeholder="e.g. Realtime Presence"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                  />
                </div>
                <div className="grid gap-1.5">
                  <Label htmlFor="flag-key">SDK Key</Label>
                  <Input
                    id="flag-key"
                    size="sm"
                    placeholder="e.g. collab.realtime_presence"
                    value={newKey}
                    onChange={(e) => setNewKey(e.target.value)}
                    className="font-mono text-xs"
                  />
                </div>
                <div className="grid gap-1.5">
                  <Label htmlFor="flag-owner">Owner Team</Label>
                  <Input
                    id="flag-owner"
                    size="sm"
                    value={newOwner}
                    onChange={(e) => setNewOwner(e.target.value)}
                  />
                </div>
                <div className="grid gap-1.5">
                  <Label htmlFor="flag-desc">Description</Label>
                  <Input
                    id="flag-desc"
                    size="sm"
                    placeholder="What does this flag control?"
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                  />
                </div>
              </DialogBody>
              <DialogFooter>
                <Button size="sm" variant="ghost" onClick={() => setCreateOpen(false)}>
                  Cancel
                </Button>
                <Button size="sm" variant="primary" onClick={handleCreateFlag}>
                  Create flag
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger size="sm" variant="outline">
              <History aria-hidden="true" className="size-3.5" />
              Audit ({audit.length})
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Audit Log</DialogTitle>
              </DialogHeader>
              <DialogBody className="max-h-80 space-y-2 overflow-y-auto">
                {audit.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-3 py-2 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-mono font-medium text-foreground">
                        {entry.flagKey}
                      </p>
                      <p className="text-muted-foreground">{entry.action}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <Badge size="sm" status="neutral">
                        {entry.environment}
                      </Badge>
                      <span className="text-muted-foreground tabular-nums">{entry.timestamp}</span>
                    </div>
                  </div>
                ))}
              </DialogBody>
            </DialogContent>
          </Dialog>

          <Button size="sm" variant="destructive-soft" onClick={killAllInEnv}>
            <ShieldAlert aria-hidden="true" className="size-3.5" />
            Kill all
          </Button>

          <Button size="icon-sm" variant="ghost" onClick={resetAll} aria-label="Reset console">
            <RotateCcw aria-hidden="true" className="size-3.5" />
          </Button>
        </div>
      </div>

      <Separator />

      {/* Filter & bulk-action bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Tabs value={statusFilter} onValueChange={(v) => setStatusFilter(v as StatusFilter)}>
          <TabsList variant="compact" size="sm" aria-label="Filter by status">
            <TabsTab value="all">
              <TabsTabLabel>All ({flags.length})</TabsTabLabel>
            </TabsTab>
            <TabsTab value="active">
              <TabsTabLabel>Active ({activeCount})</TabsTabLabel>
            </TabsTab>
            <TabsTab value="inactive">
              <TabsTabLabel>Inactive ({flags.length - activeCount})</TabsTabLabel>
            </TabsTab>
          </TabsList>
        </Tabs>

        <div className="flex w-full flex-wrap items-center gap-2.5 sm:w-auto">
          <Input
            size="sm"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, key, owner..."
            aria-label="Filter feature flags"
            className="w-full!"
            icon={<Search aria-hidden="true" />}
          />
        </div>
      </div>

      {/* Flags table */}
      <Table
        size="sm"
        containerProps={{ className: 'min-h-[18rem] max-h-[26rem]' }}
        className="min-w-[48rem]"
      >
        <TableHeader sticky>
          <TableRow>
            <TableHead className="w-10">
              <Checkbox
                size="sm"
                aria-label="Select all visible flags"
                checked={
                  allFilteredSelected ? true : someFilteredSelected ? 'indeterminate' : false
                }
                onCheckedChange={(checked) => toggleSelectAll(Boolean(checked))}
              />
            </TableHead>
            <TableHead>Flag</TableHead>
            <TableHead>Owner</TableHead>
            <TableHead className="w-48">Rollout</TableHead>
            <TableHead>Updated</TableHead>
            <TableHead className="text-end">State</TableHead>
            <TableHead className="w-10" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {pageRows.map((flag) => {
            const isEnabled = flag.enabled[env];
            const pct = flag.rollout[env];
            const isSelected = selectedIds.has(flag.id);
            return (
              <TableRow key={flag.id} data-state={isSelected ? 'selected' : undefined}>
                <TableCell>
                  <Checkbox
                    size="sm"
                    aria-label={`Select ${flag.name}`}
                    checked={isSelected}
                    onCheckedChange={(checked) => toggleSelectRow(flag.id, Boolean(checked))}
                  />
                </TableCell>
                <TableCell>
                  <div className="grid gap-0.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-medium text-foreground">{flag.name}</span>
                      <button
                        type="button"
                        onClick={() => copyKey(flag.key)}
                        title="Copy SDK key"
                        className="inline-flex items-center gap-1 rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {flag.key}
                        {copiedKey === flag.key ? (
                          <Check className="size-2.5 text-foreground" />
                        ) : (
                          <Copy className="size-2.5 opacity-60" />
                        )}
                      </button>
                    </div>
                    <span className="text-xs text-muted-foreground">{flag.description}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge
                    size="sm"
                    status={OWNER_STATUS[flag.owner as keyof typeof OWNER_STATUS] ?? 'neutral'}
                  >
                    {flag.owner}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Slider
                      size="sm"
                      min={0}
                      max={100}
                      step={5}
                      value={pct}
                      disabled={!isEnabled}
                      aria-label={`${flag.name} rollout percentage`}
                      onValueChange={(val) => updateRollout(flag.id, val)}
                      className="w-28"
                    />
                    <span className="w-9 text-end text-xs tabular-nums text-muted-foreground">
                      {isEnabled ? `${pct}%` : '0%'}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-xs text-muted-foreground tabular-nums">
                  {flag.updatedAt}
                </TableCell>
                <TableCell className="text-end">
                  <Switch
                    size="sm"
                    checked={isEnabled}
                    aria-label={`Toggle ${flag.name} in ${env}`}
                    onCheckedChange={(checked) => toggleFlag(flag.id, checked)}
                  />
                </TableCell>
                <TableCell className="text-end">
                  <Button
                    size="icon-xs"
                    variant="ghost"
                    aria-label={`Configure ${flag.name}`}
                    onClick={() => {
                      setEditingFlagId(flag.id);
                      setLastEditingFlagId(flag.id);
                    }}
                  >
                    <Settings2 className="size-3.5" />
                  </Button>
                </TableCell>
              </TableRow>
            );
          })}
          <TableEmpty colSpan={7} className="py-20">
            No feature flags match the current filters.
          </TableEmpty>
        </TableBody>
      </Table>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="m-0 text-xs text-muted-foreground tabular-nums">
          {filtered.length === 0
            ? '0 flags'
            : `Showing ${(currentPage - 1) * PAGE_SIZE + 1}–${Math.min(
                currentPage * PAGE_SIZE,
                filtered.length,
              )} of ${filtered.length} flags`}
        </p>
        <Pagination
          size="sm"
          page={currentPage}
          total={filtered.length}
          pageSize={PAGE_SIZE}
          onPageChange={setPage}
        >
          <PaginationList />
        </Pagination>
      </div>

      {/* Flag targeting & details dialog */}
      <Dialog
        open={Boolean(editingFlagId)}
        onOpenChange={(open) => {
          if (!open) setEditingFlagId(null);
        }}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editingFlag?.name}</DialogTitle>
          </DialogHeader>
          {editingFlag && (
            <DialogBody className="grid gap-4 text-sm">
              <div className="grid gap-1">
                <span className="text-xs font-medium text-muted-foreground">SDK Key</span>
                <code className="rounded-md border border-border bg-muted px-2.5 py-1.5 font-mono text-xs">
                  {editingFlag.key}
                </code>
              </div>
              <div className="grid gap-1.5">
                <span className="text-xs font-medium text-muted-foreground">Target Segments</span>
                <div className="flex flex-wrap gap-1.5">
                  {editingFlag.segments.map((seg) => (
                    <Badge key={seg} size="sm" status="info">
                      {seg}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="grid gap-1.5">
                <span className="text-xs font-medium text-muted-foreground">
                  Environment States
                </span>
                <div className="grid gap-1.5 rounded-lg border border-border bg-card p-2.5 text-xs">
                  {ENVIRONMENTS.map((e) => (
                    <div key={e.value} className="flex items-center justify-between">
                      <span>{e.label}</span>
                      <Badge
                        size="sm"
                        status={editingFlag.enabled[e.value] ? 'success' : 'neutral'}
                      >
                        {editingFlag.enabled[e.value] ? `${editingFlag.rollout[e.value]}%` : 'Off'}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </DialogBody>
          )}
          <DialogFooter className="justify-between">
            {editingFlag && (
              <Button
                size="sm"
                variant="destructive-soft"
                onClick={() => deleteFlag(editingFlag.id)}
              >
                <Trash2 aria-hidden="true" className="size-3.5" />
                Delete flag
              </Button>
            )}
            <Button size="sm" variant="outline" onClick={() => setEditingFlagId(null)}>
              Done
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {/* Locked bottom selection toast */}
      <ToastRegion
        toaster={bulkToaster}
        side="bottom"
        compact
        variant="outline"
        align="center"
        className="w-fit max-w-[calc(100vw-2rem)] p-0 [&_[data-slot=toast]]:relative [&_[data-slot=toast]]:inset-x-auto [&_[data-slot=toast]]:w-fit [&_[data-slot=toast-icon]]:hidden [&_[data-slot=toast-title]]:hidden"
      />
    </div>
  );
}

export { FeatureFlagsConsole };

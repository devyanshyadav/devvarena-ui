'use client';

import { Fragment, useState } from 'react';
import { Badge } from '@/components/library/badge';
import { Button } from '@/components/library/button';
import {
  createMenuController,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuItemIcon,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/library/dropdown-menu';
import { Separator } from '@/components/library/separator';
import {
  DotsIcon,
  ExternalLinkIcon,
  GitBranchIcon,
  LinkIcon,
  RefreshIcon,
  RotateLeftIcon,
} from '@/components/library/soft-icons';

type Deployment = {
  id: string;
  env: string;
  branch: string;
  status: 'success' | 'progress' | 'neutral';
  statusLabel: string;
  canRollback: boolean;
};

const deployments: readonly Deployment[] = [
  {
    id: 'dep_9f2a',
    env: 'Production',
    branch: 'main',
    status: 'success',
    statusLabel: 'Live',
    canRollback: true,
  },
  {
    id: 'dep_4c8e',
    env: 'Staging',
    branch: 'feat/menu-v2',
    status: 'progress',
    statusLabel: 'Building',
    canRollback: true,
  },
  {
    id: 'dep_1b7d',
    env: 'Preview',
    branch: 'fix/focus-ring',
    status: 'neutral',
    statusLabel: 'Ready',
    canRollback: false,
  },
];

function DropdownMenuDeploymentsDemo() {
  const [controller] = useState(() => createMenuController<Deployment>());
  const [log, setLog] = useState('Click any row menu or open Production programmatically.');

  return (
    <div className="w-full max-w-2xl space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-muted-foreground">Environments</span>
        <Button
          size="xs"
          variant="outline"
          onClick={async (event) => {
            const result = await controller.open({
              payload: deployments[0],
              anchor: event.currentTarget,
            });
            setLog(`Production menu closed (${result.reason}).`);
          }}
        >
          Open Production menu
        </Button>
      </div>

      <ul className="m-0 flex list-none flex-col overflow-hidden rounded-lg border border-border bg-card p-0 shadow-sm sm:flex-row">
        {deployments.map((deployment, index) => (
          <Fragment key={deployment.id}>
            {index > 0 && (
              <li aria-hidden="true" className="flex shrink-0">
                <Separator className="sm:hidden" />
                <Separator orientation="vertical" className="hidden sm:block" />
              </li>
            )}
            <li className="flex min-w-0 flex-1 items-center justify-between gap-2.5 px-3.5 py-2.5">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="truncate text-sm font-medium text-foreground">
                    {deployment.env}
                  </span>
                  <Badge size="xs" status={deployment.status} icon={null}>
                    {deployment.statusLabel}
                  </Badge>
                </div>
                <p className="m-0 mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                  <GitBranchIcon aria-hidden="true" className="size-3 shrink-0" />
                  <span className="truncate font-mono">{deployment.branch}</span>
                </p>
              </div>

              <DropdownMenuTrigger
                controller={controller}
                payload={deployment}
                variant="ghost"
                size="icon-sm"
                aria-label={`Actions for ${deployment.env}`}
              >
                <DotsIcon aria-hidden="true" />
              </DropdownMenuTrigger>
            </li>
          </Fragment>
        ))}
      </ul>

      <DropdownMenu
        controller={controller}
        pendingAnnouncement="Triggering redeploy"
        onAction={async (value) => {
          const target = controller.getPayload();
          if (!target) return;
          if (value === 'redeploy') {
            await new Promise<void>((resolve) => setTimeout(resolve, 1100));
            setLog(`Queued redeploy for ${target.env} (${target.branch}).`);
            return;
          }
          const messages: Record<string, string> = {
            'copy-url': `Copied preview URL for ${target.env}.`,
            rollback: `Rolled back ${target.env} to previous release.`,
          };
          setLog(messages[value] ?? `${value} on ${target.env}`);
        }}
      >
        <DropdownMenuContent<Deployment> align="end" collisionPadding={12} className="w-56">
          {({ payload }) =>
            payload && (
              <>
                <DropdownMenuGroup>
                  <DropdownMenuLabel>
                    {payload.env} · {payload.id}
                  </DropdownMenuLabel>
                  <DropdownMenuItem value="redeploy">
                    <DropdownMenuItemIcon>
                      <RefreshIcon />
                    </DropdownMenuItemIcon>
                    Redeploy build
                  </DropdownMenuItem>
                  <DropdownMenuItem value="copy-url">
                    <DropdownMenuItemIcon>
                      <LinkIcon />
                    </DropdownMenuItemIcon>
                    Copy deployment URL
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    render={
                      <a
                        href="/docs/components/dropdown-menu"
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                  >
                    <DropdownMenuItemIcon>
                      <ExternalLinkIcon />
                    </DropdownMenuItemIcon>
                    Inspect logs
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem value="rollback" destructive disabled={!payload.canRollback}>
                  <DropdownMenuItemIcon>
                    <RotateLeftIcon />
                  </DropdownMenuItemIcon>
                  Rollback release
                </DropdownMenuItem>
              </>
            )
          }
        </DropdownMenuContent>
      </DropdownMenu>
      <p role="status" className="m-0 min-h-5 mt-2 text-xs text-muted-foreground">
        {log}
      </p>
    </div>
  );
}

export { DropdownMenuDeploymentsDemo };

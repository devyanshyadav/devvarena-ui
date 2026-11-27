'use client';

import { useEffect, useRef, useState } from 'react';
import { Badge } from '@/components/library/badge';
import { Button } from '@/components/library/button';
import { RocketIcon, ShieldAlertIcon } from '@/components/library/soft-icons';
import { createToaster, ToastRegion } from '@/components/library/toast';

function ToastDeploymentPipelineDemo() {
  const [queue] = useState(() => createToaster());
  const [deployId, setDeployId] = useState<string | null>(null);
  const [stage, setStage] = useState('Idle');
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      for (const timer of timersRef.current) window.clearTimeout(timer);
      queue.dismiss();
    };
  }, [queue]);

  function clearStepTimers() {
    for (const timer of timersRef.current) window.clearTimeout(timer);
    timersRef.current = [];
  }

  function runPromiseDeploy(succeeds: boolean) {
    setStage('Deploying via promise…');
    const request = new Promise<{ version: string }>((resolve, reject) => {
      window.setTimeout(() => {
        if (succeeds) resolve({ version: 'v2.14.0' });
        else reject(new Error('Build failed in @acme/ui (exit code 1).'));
      }, 1100);
    });

    queue.promise(request, {
      loading: {
        title: 'Deploying v2.14.0',
        description: 'Uploading build artifacts to edge regions…',
      },
      success: (data) => {
        setStage(`Deployed ${data.version}`);
        return {
          title: `Deployed ${data.version}`,
          description: 'Production traffic is now serving the new release.',
        };
      },
      error: (err) => {
        setStage('Deploy failed');
        return {
          title: 'Deployment failed',
          description: err instanceof Error ? err.message : 'Unexpected build error.',
          action: {
            label: 'Retry',
            onAction: () => runPromiseDeploy(true),
          },
        };
      },
    });
  }

  function runSteppedUpdate() {
    clearStepTimers();
    const id = queue.loading('Building release bundle', {
      id: 'release-pipeline',
      description: 'Step 1 of 3 · Compiling TypeScript…',
    });
    setDeployId(id);
    setStage('Step 1/3 · Compiling');

    timersRef.current.push(
      window.setTimeout(() => {
        queue.update(id, {
          title: 'Running database migrations',
          description: 'Step 2 of 3 · Applying 2 schema changes…',
        });
        setStage('Step 2/3 · Migrating');
      }, 1000),
      window.setTimeout(() => {
        queue.update(id, {
          type: 'success',
          title: 'Release v2.15.0 is live',
          description: 'All 3 pipeline stages completed cleanly.',
          duration: 4500,
        });
        setDeployId(null);
        setStage('Live · v2.15.0');
      }, 2100),
    );
  }

  function triggerPersistentAlert() {
    queue.warning('Session expiring soon', {
      description: 'Save your changes or extend your session to stay signed in.',
      duration: Number.POSITIVE_INFINITY,
      dismissible: false,
      priority: 'assertive',
      action: {
        label: 'Extend session',
        onAction: () => setStage('Session extended 30m'),
      },
      cancel: {
        label: 'Sign out',
        onCancel: () => setStage('Signed out'),
      },
    });
  }

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="space-y-3 rounded-lg border border-border bg-card p-4 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <RocketIcon aria-hidden="true" className="size-4 text-primary" />
            <span className="text-sm font-medium text-foreground">Release pipeline</span>
          </div>
          <Badge size="xs" status="neutral" icon={null}>
            {stage}
          </Badge>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button size="sm" onClick={() => runPromiseDeploy(true)}>
            Deploy (promise)
          </Button>
          <Button size="sm" variant="secondary" onClick={() => runPromiseDeploy(false)}>
            Simulate failure
          </Button>
          <Button size="sm" variant="outline" onClick={runSteppedUpdate}>
            Stepped update
          </Button>
          {deployId && (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                clearStepTimers();
                queue.dismiss(deployId);
                setDeployId(null);
                setStage('Cancelled');
              }}
            >
              Dismiss
            </Button>
          )}
          <Button size="sm" variant="outline" onClick={triggerPersistentAlert}>
            <ShieldAlertIcon aria-hidden="true" />
            Persistent alert
          </Button>
        </div>
      </div>

      <ToastRegion
        toaster={queue}
        variant="soft"
        progress
        side="top"
        align="center"
        maxVisible={3}
      />
    </div>
  );
}

export { ToastDeploymentPipelineDemo };

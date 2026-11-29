'use client';

import { useEffect, useState } from 'react';
import { Badge } from '@/components/library/badge';
import { Button } from '@/components/library/button';
import { DvBell, DvUserPlus } from '@/components/library/dv-icons';
import { Label } from '@/components/library/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/library/select';
import { Switch, SwitchThumb } from '@/components/library/switch';
import {
  createToaster,
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastIcon,
  ToastProgress,
  ToastRegion,
  ToastTitle,
} from '@/components/library/toast';
import { surfaceRegionInset } from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

type ToastSide = 'top' | 'bottom';
type ToastAlign = 'start' | 'center' | 'end';

const sides: { value: ToastSide; label: string }[] = [
  { value: 'bottom', label: 'Bottom' },
  { value: 'top', label: 'Top' },
];

const aligns: { value: ToastAlign; label: string }[] = [
  { value: 'start', label: 'Start' },
  { value: 'center', label: 'Center' },
  { value: 'end', label: 'End' },
];

const burstMessages = [
  {
    type: 'info' as const,
    title: 'Comment on PR #418',
    description: 'Kofi mentioned you in toast/index.tsx.',
  },
  {
    type: 'success' as const,
    title: 'Checks passed',
    description: 'All 12 CI checks finished in 42s.',
  },
  {
    type: 'warning' as const,
    title: 'Preview expiring',
    description: 'Branch preview will sleep in 10 minutes.',
  },
];

function ToastPlacementStackingDemo() {
  const [queue] = useState(() => createToaster());
  const [side, setSide] = useState<ToastSide>('bottom');
  const [align, setAlign] = useState<ToastAlign>('end');
  const [expanded, setExpanded] = useState(false);

  useEffect(() => () => queue.dismiss(), [queue]);

  function sendBurst() {
    for (const item of burstMessages) {
      queue[item.type](item.title, { description: item.description });
    }
  }

  function sendCustomInvite() {
    queue.info('Inès Moreau invited you', {
      description: 'Collaborator access to Design System.',
      data: { role: 'Editor', custom: true },
      action: { label: 'Accept', onAction: () => {} },
      cancel: { label: 'Decline', onCancel: () => {} },
    });
  }

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-3.5">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Select
          size="xs"
          items={sides}
          value={side}
          onValueChange={(next) => next && setSide(next as ToastSide)}
        >
          <SelectTrigger aria-label="Toast side" className="w-28">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {sides.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          size="xs"
          items={aligns}
          value={align}
          onValueChange={(next) => next && setAlign(next as ToastAlign)}
        >
          <SelectTrigger aria-label="Toast alignment" className="w-28">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {aligns.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Label
          htmlFor="toast-stack-expanded"
          className="flex cursor-pointer items-center gap-2 text-xs text-muted-foreground"
        >
          <Switch
            id="toast-stack-expanded"
            size="xs"
            checked={expanded}
            onCheckedChange={setExpanded}
          >
            <SwitchThumb />
          </Switch>
          Expanded
        </Label>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button size="sm" onClick={sendBurst}>
          <DvBell aria-hidden="true" />
          Stack 3 toasts
        </Button>
        <Button size="sm" variant="outline" onClick={sendCustomInvite}>
          <DvUserPlus aria-hidden="true" />
          Custom invite card
        </Button>
      </div>

      <ToastRegion
        toaster={queue}
        side={side}
        align={align}
        expanded={expanded}
        maxVisible={3}
        variant="accent"
        progress
      >
        {(message) => {
          const data = message.data as { role?: string; custom?: boolean } | undefined;
          return (
            <Toast>
              <div className={cn(surfaceRegionInset, 'flex items-start gap-3')}>
                <ToastIcon type={message.type}>
                  {data?.custom ? <DvUserPlus aria-hidden="true" /> : undefined}
                </ToastIcon>
                <div className="grid min-w-0 flex-1 gap-1">
                  <div className="flex items-center gap-2">
                    <ToastTitle />
                    {data?.role && (
                      <Badge size="xs" status="info" icon={null}>
                        {data.role}
                      </Badge>
                    )}
                  </div>
                  <ToastDescription />
                  {(message.action || message.cancel) && (
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <ToastAction variant="primary" />
                      {message.cancel && (
                        <ToastClose variant="outline" size="xs" action={message.cancel.onCancel}>
                          {message.cancel.label}
                        </ToastClose>
                      )}
                    </div>
                  )}
                </div>
                {!message.cancel && <ToastClose />}
              </div>
              <ToastProgress duration={message.duration} />
            </Toast>
          );
        }}
      </ToastRegion>
    </div>
  );
}

export { ToastPlacementStackingDemo };

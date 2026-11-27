'use client';

import { useEffect, useState } from 'react';
import { Badge } from '@/components/library/badge';
import { Button } from '@/components/library/button';
import { DvCloudUpload, DvPause, DvPlay, DvRotateLeft } from '@/components/library/dv-icons';
import {
  Progress,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
  type ProgressVariant,
} from '@/components/library/progress';

type TransferPhase = 'connecting' | 'uploading' | 'paused' | 'complete';

const variants: { value: ProgressVariant; label: string }[] = [
  { value: 'linear', label: 'Linear' },
  { value: 'segmented', label: 'Segmented' },
  { value: 'circular', label: 'Circular' },
];

function ProgressLiveTransferDemo({ startComplete = false }: { startComplete?: boolean } = {}) {
  const [phase, setPhase] = useState<TransferPhase>(startComplete ? 'complete' : 'connecting');
  const [percent, setPercent] = useState<number | null>(startComplete ? 100 : null);
  const [variant, setVariant] = useState<ProgressVariant>('linear');

  const effectivePhase: TransferPhase =
    phase === 'uploading' && percent !== null && percent >= 100 ? 'complete' : phase;

  useEffect(() => {
    if (effectivePhase === 'connecting') {
      const timer = window.setTimeout(() => {
        setPercent(8);
        setPhase('uploading');
      }, 1500);
      return () => window.clearTimeout(timer);
    }
    if (effectivePhase !== 'uploading') return;
    const interval = window.setInterval(() => {
      setPercent((current) => Math.min(100, (current ?? 0) + 12));
    }, 550);
    return () => window.clearInterval(interval);
  }, [effectivePhase]);

  const badgeStatus =
    effectivePhase === 'complete'
      ? 'success'
      : effectivePhase === 'paused'
        ? 'warning'
        : effectivePhase === 'connecting'
          ? 'neutral'
          : 'progress';

  const badgeLabel =
    effectivePhase === 'complete'
      ? 'Complete'
      : effectivePhase === 'paused'
        ? 'Paused'
        : effectivePhase === 'connecting'
          ? 'Connecting…'
          : 'Uploading';

  return (
    <div className="w-full max-w-md space-y-4 rounded-lg border border-border bg-card p-4 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <DvCloudUpload aria-hidden="true" className="size-4 shrink-0 text-primary" />
          <span className="truncate text-sm font-medium text-foreground">release-v2.14.tar.gz</span>
        </div>
        <Badge size="xs" status={badgeStatus} icon={null}>
          {badgeLabel}
        </Badge>
      </div>

      <div className="flex flex-wrap gap-1.5">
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

      <Progress value={percent} variant={variant} showValueMarker={variant !== 'circular'}>
        <ProgressLabel>
          {phase === 'connecting'
            ? 'Negotiating edge upload…'
            : phase === 'complete'
              ? 'Upload verified'
              : 'Uploading release bundle'}
        </ProgressLabel>
        <ProgressValue>{percent === null ? 'Connecting…' : undefined}</ProgressValue>
        <ProgressTrack segments={8} />
      </Progress>

      <div className="flex flex-wrap items-center gap-2">
        {phase === 'uploading' ? (
          <Button size="xs" variant="secondary" onClick={() => setPhase('paused')}>
            <DvPause aria-hidden="true" />
            Pause
          </Button>
        ) : (
          <Button
            size="xs"
            disabled={phase === 'connecting'}
            onClick={() => {
              if (phase === 'complete') {
                setPercent(0);
              }
              setPhase('uploading');
            }}
          >
            <DvPlay aria-hidden="true" />
            {phase === 'complete' ? 'Replay' : 'Resume'}
          </Button>
        )}
        <Button
          size="xs"
          variant="outline"
          onClick={() => {
            setPercent(null);
            setPhase('connecting');
          }}
        >
          <DvRotateLeft aria-hidden="true" />
          Restart (indeterminate)
        </Button>
      </div>
    </div>
  );
}

export { ProgressLiveTransferDemo };

'use client';

import {
  Progress,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from '@/components/library/progress';
import { Separator } from '@/components/library/separator';

function ProgressFormatsBoundsDemo() {
  return (
    <div className="w-full max-w-md space-y-4 rounded-lg border border-border bg-card p-4 shadow-sm">
      <Progress
        value={3}
        min={1}
        max={5}
        variant="segmented"
        format={(step) => `Step ${step} of 5`}
        getValueLabel={(value, { max }) => `Onboarding step ${value} of ${max}`}
      >
        <ProgressLabel>Workspace onboarding</ProgressLabel>
        <ProgressValue />
        <ProgressTrack segments={4} />
      </Progress>

      <Separator />

      <Progress
        value={148}
        max={250}
        format={{ style: 'unit', unit: 'gigabyte' }}
        getValueLabel={(value, { max }) => `${value} of ${max} gigabytes backed up`}
      >
        <ProgressLabel>Cloud backup</ProgressLabel>
        <ProgressValue />
        <ProgressTrack />
      </Progress>

      <Separator />

      <Progress value={87.4} format={{ style: 'percent', maximumFractionDigits: 1 }}>
        <ProgressLabel>Video render</ProgressLabel>
        <ProgressValue />
        <ProgressTrack />
      </Progress>

      <Separator />

      <Progress value={42} max={60} format={(minutes) => `${60 - minutes} min left`}>
        <ProgressLabel>Database snapshot</ProgressLabel>
        <ProgressValue />
        <ProgressTrack />
      </Progress>

      <Separator />

      <Progress value={64} locale="de-DE">
        <ProgressLabel>Synchronisierung (de-DE)</ProgressLabel>
        <ProgressValue />
        <ProgressTrack />
      </Progress>
    </div>
  );
}

export { ProgressFormatsBoundsDemo };

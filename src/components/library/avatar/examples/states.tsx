'use client';

import { useState } from 'react';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  type AvatarLoadingStatus,
} from '@/components/library/avatar';
import { Badge } from '@/components/library/badge';
import { Button } from '@/components/library/button';

const SOURCES = [
  'https://github.com/shadcn.png',
  'https://invalid.example.invalid/missing-avatar.png',
];

export function AvatarStatesDemo() {
  const [sourceIndex, setSourceIndex] = useState(0);
  const [status, setStatus] = useState<AvatarLoadingStatus>('idle');
  const [clicks, setClicks] = useState(0);

  return (
    <div className="flex flex-wrap items-center gap-4">
      <Avatar
        render={<button type="button" aria-label="Toggle profile avatar" />}
        onClick={() => setClicks((count) => count + 1)}
        onLoadingStatusChange={(nextStatus) => setStatus(nextStatus)}
      >
        <AvatarImage src={SOURCES[sourceIndex]} alt="" />
        <AvatarFallback aria-hidden="true">
          {(state) => (state.loadingStatus === 'error' ? '!' : 'CN')}
        </AvatarFallback>
      </Avatar>

      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setSourceIndex((i) => (i === 0 ? 1 : 0))}
        >
          {sourceIndex === 0 ? 'Simulate error' : 'Restore image'}
        </Button>
        <Badge
          status={status === 'error' ? 'error' : status === 'loaded' ? 'success' : 'neutral'}
          size="sm"
        >
          Status: {status}
        </Badge>
        {clicks > 0 ? (
          <span className="text-xs text-muted-foreground">Clicked {clicks}×</span>
        ) : null}
      </div>
    </div>
  );
}

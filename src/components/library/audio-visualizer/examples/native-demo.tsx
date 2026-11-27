'use client';

import { useRef, useState } from 'react';
import {
  AudioPlayer,
  AudioPlayerControls,
  AudioPlayerMute,
  AudioPlayerPlay,
  AudioPlayerSeek,
  AudioPlayerSpeed,
  AudioPlayerStatus,
  AudioPlayerTime,
} from '@/components/library/audio-player';
import { AudioVisualizer, type AudioVisualizerHandle } from '@/components/library/audio-visualizer';

export function AudioVisualizerNativeDemo() {
  const audio = useRef<HTMLAudioElement>(null);
  const visualizer = useRef<AudioVisualizerHandle>(null);
  const [error, setError] = useState('');

  return (
    <AudioPlayer
      src="https://res.cloudinary.com/dblq1ue8e/video/upload/v1793623257/producesplatinum-vlog-hip-hop-483574_vdfgko.mp3"
      mediaRef={audio}
      audioProps={{ crossOrigin: 'anonymous' }}
      unstyled
      aria-label="Compact audio visualizer"
      className="w-full max-w-xl space-y-4 rounded-xl p-4 text-card-foreground md:p-6"
    >
      <AudioVisualizer
        ref={visualizer}
        audioRef={audio}
        variant="wave"
        theme="acoustic"
        barCount={48}
        onError={setError}
        className="h-40"
      />
      <AudioPlayerControls className="flex-nowrap gap-2 rounded-lg bg-muted px-2 py-1.5">
        <AudioPlayerPlay
          variant="ghost"
          onClick={() => {
            setError('');
            void visualizer.current?.connect();
          }}
        />
        <span className="flex shrink-0 items-center gap-1 text-xs tabular-nums text-muted-foreground">
          <AudioPlayerTime /> / <AudioPlayerTime mode="duration" />
        </span>
        <AudioPlayerSeek className="min-w-0 flex-1" />
        <AudioPlayerMute />
        <AudioPlayerSpeed className="shrink-0" />
      </AudioPlayerControls>
      <AudioPlayerStatus className="sr-only" />
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </AudioPlayer>
  );
}

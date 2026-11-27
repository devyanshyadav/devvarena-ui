'use client';

import { useRef, useState } from 'react';
import {
  AudioPlayer,
  AudioPlayerControls,
  AudioPlayerMute,
  AudioPlayerPlay,
  AudioPlayerSeek,
  AudioPlayerTime,
  AudioPlayerVolume,
} from '@/components/library/audio-player';
import {
  AudioVisualizer,
  type AudioVisualizerHandle,
  type AudioVisualizerTheme,
  type AudioVisualizerVariant,
} from '@/components/library/audio-visualizer';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/components/library/tabs';

const variants: AudioVisualizerVariant[] = [
  'radial',
  'halo',
  'bars',
  'wave',
  'silk',
  'orb',
  'led',
  'scope',
];
const themes: AudioVisualizerTheme[] = ['classic', 'acoustic', 'neon', 'sunset', 'progress'];

export function AudioVisualizerDemo() {
  const audio = useRef<HTMLAudioElement>(null);
  const visualizers = useRef<(AudioVisualizerHandle | null)[]>([]);
  const [theme, setTheme] = useState<AudioVisualizerTheme>('classic');
  const [error, setError] = useState('');

  return (
    <AudioPlayer
      src="https://res.cloudinary.com/dblq1ue8e/video/upload/v1793623257/producesplatinum-vlog-hip-hop-483574_vdfgko.mp3"
      mediaRef={audio}
      audioProps={{ crossOrigin: 'anonymous' }}
      aria-label="Audio spectrum studio"
      unstyled
      className="w-full"
    >
      <Tabs
        value={theme}
        onValueChange={(value) => setTheme(value as AudioVisualizerTheme)}
        className="min-w-0"
      >
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <TabsList size="sm" aria-label="Visualizer color palette" className="max-w-full">
            {themes.map((value) => (
              <TabsTab key={value} value={value} className="capitalize">
                {value}
              </TabsTab>
            ))}
          </TabsList>
          <AudioPlayerControls className="w-full gap-2 lg:max-w-md">
            <AudioPlayerPlay
              onClick={() => {
                setError('');
                for (const visualizer of visualizers.current) void visualizer?.connect();
              }}
            />
            <AudioPlayerTime className="text-xs tabular-nums" />
            <AudioPlayerSeek className="min-w-20 flex-1" />
            <AudioPlayerTime mode="duration" className="text-xs tabular-nums" />
            <AudioPlayerMute />
            <AudioPlayerVolume className="hidden w-16 md:block" />
          </AudioPlayerControls>
        </div>
        <TabsPanel value={theme} className="mt-4">
          <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {variants.map((variant, index) => (
              <figure key={variant} className="m-0 min-w-0 space-y-2">
                <AudioVisualizer
                  ref={(handle) => {
                    visualizers.current[index] = handle;
                  }}
                  audioRef={audio}
                  variant={variant}
                  theme={theme}
                  frameRate={30}
                  onError={setError}
                  className="aspect-square h-auto rounded-none"
                />
                <figcaption className="text-center text-xs font-medium capitalize text-muted-foreground">
                  {variant}
                </figcaption>
              </figure>
            ))}
          </div>
        </TabsPanel>
      </Tabs>
      {error && (
        <p role="alert" className="text-xs text-destructive">
          {error}
        </p>
      )}
      {/* <AudioPlayerStatus /> */}
    </AudioPlayer>
  );
}

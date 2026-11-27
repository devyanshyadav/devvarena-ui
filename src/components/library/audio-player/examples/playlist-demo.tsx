'use client';

import { type Ref, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AudioPlayer,
  AudioPlayerArtwork,
  AudioPlayerControls,
  AudioPlayerDownload,
  AudioPlayerFooter,
  AudioPlayerHeader,
  AudioPlayerMute,
  AudioPlayerNext,
  AudioPlayerPlay,
  AudioPlayerPrevious,
  AudioPlayerRepeat,
  AudioPlayerSeek,
  AudioPlayerShuffle,
  AudioPlayerSkip,
  AudioPlayerSleepTimer,
  AudioPlayerSpeed,
  AudioPlayerStatus,
  AudioPlayerTime,
  AudioPlayerVisualizer,
  AudioPlayerVolume,
  useAudioPlayer,
} from '@/components/library/audio-player';
import { Button } from '@/components/library/button';
import { CloseIcon, DownloadIcon, HeartIcon, MusicIcon } from '@/components/library/soft-icons';
import { useSlidingHighlight } from '@/hooks/use-sliding-highlight';

const tracks = [
  {
    title: 'Chill Out',
    artist: 'sub_clair',
    accent: '#2563eb',
    src: 'https://res.cloudinary.com/dblq1ue8e/video/upload/v1793602843/sub_clair-chill-out-622413_mswmbq.mp3',
  },
  {
    title: 'Inspiring Cinematic Ambient',
    artist: 'Lexin Music',
    accent: '#9333ea',
    src: 'https://res.cloudinary.com/dblq1ue8e/video/upload/v1793602826/lexin_music-inspiring-cinematic-ambient-116199_eumels.mp3',
  },
  {
    title: 'Relaxing',
    artist: 'Music for Videos',
    accent: '#0d9488',
    src: 'https://res.cloudinary.com/dblq1ue8e/video/upload/v1793602803/music_for_videos-relaxing-145038_hxe1ba.mp3',
  },
  {
    title: 'Toward the Dream',
    artist: 'Grand Project',
    accent: '#ea580c',
    src: 'https://res.cloudinary.com/dblq1ue8e/video/upload/v1793602774/grand_project-toward-the-dream-uplifting-orchestral-adventure-full-2m52s-628698_j3fe2b.mp3',
  },
];

function AlbumProfile({
  accent,
  title,
  playRef,
  interactive = false,
}: {
  accent: string;
  title: string;
  playRef?: Ref<HTMLButtonElement>;
  interactive?: boolean;
}) {
  const { playing } = useAudioPlayer();
  return (
    <AudioPlayerArtwork
      className="group/album relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-md md:size-14"
      style={{
        background: `radial-gradient(ellipse at 20% 10%,color-mix(in oklab,${accent},white 40%),transparent 65%),linear-gradient(145deg,${accent},color-mix(in oklab,${accent},black 50%))`,
      }}
    >
      <div
        className={
          interactive
            ? 'pointer-events-none absolute inset-0 grid place-items-center transition-opacity duration-150 group-hover/album:opacity-0 group-focus-within/album:opacity-0 motion-reduce:transition-none'
            : 'pointer-events-none absolute inset-0 grid place-items-center'
        }
      >
        {playing ? (
          <AudioPlayerVisualizer className="h-5 text-white" />
        ) : (
          <MusicIcon aria-hidden="true" className="size-5 text-white/70" />
        )}
      </div>
      {interactive && (
        <AudioPlayerPlay
          ref={playRef}
          variant="ghost"
          aria-label={`Play or pause ${title}`}
          className="absolute inset-0 size-full md:size-full rounded-none border-0 !bg-transparent p-0 text-white opacity-0 hover:bg-black/25 group-hover/album:opacity-100 group-focus-within/album:opacity-100 focus-visible:opacity-100 focus-visible:ring-inset focus-visible:ring-offset-0 motion-safe:active:translate-y-0 transition-opacity motion-reduce:transition-none"
        />
      )}
    </AudioPlayerArtwork>
  );
}

function ClosePlayer({ onClose }: { onClose: () => void }) {
  const audio = useAudioPlayer();
  return (
    <Button
      variant="ghost"
      size="icon-xs"
      aria-label="Close player"
      onClick={() => {
        audio.pause();
        onClose();
      }}
    >
      <CloseIcon aria-hidden="true" />
    </Button>
  );
}

export function AudioPlayerPlaylistDemo() {
  const [current, setCurrent] = useState<number | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const { containerRef, highlightStyle } = useSlidingHighlight();
  const [shuffle, setShuffle] = useState(false);
  const media = useRef<(HTMLAudioElement | null)[]>([]);
  const playButtons = useRef<(HTMLButtonElement | null)[]>([]);

  function choose(position: number) {
    if (position < 0 || position >= tracks.length) return;
    setCurrent(position);
    if (media.current[position]?.paused) playButtons.current[position]?.click();
  }

  function next(position: number) {
    return shuffle
      ? (position + 1 + Math.floor(Math.random() * (tracks.length - 1))) % tracks.length
      : position + 1;
  }

  return (
    <section
      aria-label="Quiet hours playlist"
      className="w-full max-w-5xl space-y-4"
      style={{ paddingBottom: current === null ? undefined : '18rem' }}
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="m-0 flex items-center gap-2 text-lg font-semibold">
          <MusicIcon aria-hidden="true" className="size-5 text-muted-foreground" /> Quiet hours
        </h2>
        <span className="text-xs text-muted-foreground">{tracks.length} tracks</span>
      </div>
      <div ref={containerRef} className="relative isolate">
        <span
          aria-hidden="true"
          style={highlightStyle}
          className="-z-10 rounded-md bg-muted/70 transition-[transform,width,height,opacity] duration-200 ease-out motion-reduce:transition-none"
        />
        <ol className="m-0 list-none space-y-2 p-0">
          {tracks.map((track, index) => (
            <li key={track.src} data-highlight-item>
              <AudioPlayer
                unstyled
                src={track.src}
                mediaRef={(element) => {
                  media.current[index] = element;
                }}
                aria-label={`${track.title} by ${track.artist}`}
                className="rounded-md border border-transparent p-3 data-[selected=true]:bg-muted/40"
                data-selected={current === index}
                audioProps={{
                  preload: 'metadata',
                  onPlay: () => {
                    for (const [position, element] of media.current.entries()) {
                      if (position !== index) element?.pause();
                    }
                    setCurrent(index);
                  },
                  onEnded: (event) => {
                    if (!event.defaultPrevented) choose(next(index));
                  },
                }}
              >
                <div className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 md:grid-cols-[auto_minmax(0,1fr)_minmax(10rem,1.2fr)_auto_auto] md:gap-4">
                  <AlbumProfile
                    accent={track.accent}
                    title={track.title}
                    interactive
                    playRef={(element) => {
                      playButtons.current[index] = element;
                    }}
                  />
                  <div className="min-w-0">
                    <h3 className="m-0 truncate text-sm font-medium">{track.title}</h3>
                    <p className="m-0 mt-1 truncate text-xs text-muted-foreground">
                      {track.artist}
                    </p>
                  </div>
                  <div className="col-span-full min-w-0 md:col-span-1 md:col-start-3 md:row-start-1">
                    <AudioPlayerSeek
                      variant="wave-filled"
                      aria-label={`Seek ${track.title}`}
                      className="[--audio-waveform-height:0.3rem]"
                    />
                  </div>
                  <AudioPlayerTime
                    mode="duration"
                    className="hidden text-xs text-muted-foreground md:block"
                  />
                  <div className="col-start-3 row-start-1 flex items-center md:col-start-5">
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Favorite ${track.title}`}
                      aria-pressed={favorites.includes(track.src)}
                      onClick={() =>
                        setFavorites((previous) =>
                          previous.includes(track.src)
                            ? previous.filter((src) => src !== track.src)
                            : [...previous, track.src],
                        )
                      }
                    >
                      <HeartIcon
                        aria-hidden="true"
                        className={
                          favorites.includes(track.src)
                            ? 'fill-current fill-rose-500 stroke-rose-500 '
                            : undefined
                        }
                      />
                    </Button>
                    <AudioPlayerDownload aria-label={`Download ${track.title}`} className="px-2">
                      <DownloadIcon aria-hidden="true" className="size-4" />
                    </AudioPlayerDownload>
                  </div>
                </div>
                <AudioPlayerStatus className="sr-only">
                  {({ status, error }) =>
                    status === 'error'
                      ? error
                      : status === 'starting' || status === 'buffering'
                        ? 'Loading audio…'
                        : ''
                  }
                </AudioPlayerStatus>
                {current === index &&
                  createPortal(
                    <aside
                      aria-label="Now playing"
                      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-card p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-card-foreground shadow-lg animate-in fade-in slide-in-from-bottom-4 blur-in-sm duration-300 motion-reduce:animate-none"
                    >
                      <div className="mx-auto flex max-w-6xl flex-col gap-3">
                        <AudioPlayerHeader className="m-0 p-0">
                          <AlbumProfile accent={track.accent} title={track.title} />
                          <div className="min-w-0 flex-1">
                            <div className="flex min-w-0 items-center gap-2">
                              <p className="m-0 truncate text-sm font-semibold">{track.title}</p>
                            </div>
                            <p className="m-0 truncate text-xs text-muted-foreground">
                              {track.artist}
                            </p>
                          </div>
                          <AudioPlayerPrevious
                            disabled={index === 0}
                            onClick={() => choose(index - 1)}
                          />
                          <AudioPlayerPlay />
                          <AudioPlayerNext
                            disabled={!shuffle && index === tracks.length - 1}
                            onClick={() => choose(next(index))}
                          />
                          <ClosePlayer
                            onClose={() => {
                              setCurrent(null);
                              playButtons.current[index]?.focus({ preventScroll: true });
                            }}
                          />
                        </AudioPlayerHeader>
                        <div className="flex min-w-0 items-center gap-3">
                          <AudioPlayerTime className="text-xs tabular-nums text-muted-foreground" />
                          <AudioPlayerSeek
                            aria-label="Now playing position"
                            className="min-w-0 flex-1 [&_[data-slot=audio-player-slider-track]]:h-1.5 [&_[data-slot=audio-player-slider-thumb]]:h-4"
                          />
                          <AudioPlayerTime
                            mode="remaining"
                            className="text-xs tabular-nums text-muted-foreground"
                          />
                        </div>
                        <AudioPlayerFooter className="m-0 p-0 gap-2">
                          <AudioPlayerControls className="gap-1">
                            <AudioPlayerShuffle
                              active={shuffle}
                              onClick={() => setShuffle(!shuffle)}
                            />
                            <AudioPlayerRepeat />
                            <AudioPlayerSkip seconds={-10} />
                            <AudioPlayerSkip seconds={10} />
                            <AudioPlayerSpeed />
                            <AudioPlayerSleepTimer />
                          </AudioPlayerControls>
                          <div className="flex items-center gap-2">
                            <AudioPlayerMute />
                            <AudioPlayerVolume className="w-20" />
                          </div>
                        </AudioPlayerFooter>
                      </div>
                    </aside>,
                    document.body,
                  )}
              </AudioPlayer>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

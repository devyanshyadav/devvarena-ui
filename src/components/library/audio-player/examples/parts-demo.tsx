'use client';

import {
  AudioPlayer,
  AudioPlayerArtwork,
  AudioPlayerCaptions,
  AudioPlayerControls,
  AudioPlayerDescription,
  AudioPlayerDownload,
  AudioPlayerFooter,
  AudioPlayerHeader,
  AudioPlayerLoopSegment,
  AudioPlayerMute,
  AudioPlayerNext,
  AudioPlayerPlay,
  AudioPlayerPrevious,
  AudioPlayerQueue,
  AudioPlayerQueueItem,
  AudioPlayerQueueMove,
  AudioPlayerQueueRemove,
  AudioPlayerQueueSelect,
  AudioPlayerRepeat,
  AudioPlayerRestart,
  AudioPlayerSeek,
  AudioPlayerShuffle,
  AudioPlayerSkip,
  AudioPlayerSleepTimer,
  AudioPlayerSpeed,
  AudioPlayerStatus,
  AudioPlayerTime,
  AudioPlayerTitle,
  AudioPlayerTranscript,
  AudioPlayerTranscriptCue,
  AudioPlayerVisualizer,
  AudioPlayerVolume,
} from '@/components/library/audio-player';
import { MusicIcon } from '@/components/library/soft-icons';

export function AudioPlayerPartsDemo() {
  return (
    <AudioPlayer
      unstyled
      src="https://res.cloudinary.com/dblq1ue8e/video/upload/v1793602826/lexin_music-inspiring-cinematic-ambient-116199_eumels.mp3"
      audioProps={{ crossOrigin: 'anonymous' }}
      aria-label="Audio component collection"
      className="w-full max-w-3xl"
    >
      <div className="flex flex-wrap items-start gap-8">
        <div className="flex flex-col gap-2">
          <code className="text-xs text-muted-foreground">Artwork</code>
          <AudioPlayerArtwork className="size-12" aria-hidden="true">
            <MusicIcon className="m-3 size-6" />
          </AudioPlayerArtwork>
        </div>
        <div className="flex flex-col gap-2">
          <code className="text-xs text-muted-foreground">Header · Title · Description</code>
          <AudioPlayerHeader className="m-0 p-0">
            <div>
              <AudioPlayerTitle>Track title</AudioPlayerTitle>
              <AudioPlayerDescription>Artist or supporting information</AudioPlayerDescription>
            </div>
          </AudioPlayerHeader>
        </div>
        <div className="flex flex-col gap-2">
          <code className="text-xs text-muted-foreground">Play</code>
          <AudioPlayerPlay />
        </div>
        <div className="flex flex-col gap-2">
          <code className="text-xs text-muted-foreground">Skip</code>
          <AudioPlayerControls>
            <AudioPlayerSkip seconds={-10} />
            <AudioPlayerSkip seconds={10} />
          </AudioPlayerControls>
        </div>
        <div className="flex flex-col gap-2">
          <code className="text-xs text-muted-foreground">Restart</code>
          <AudioPlayerRestart />
        </div>
        <div className="flex flex-col gap-2">
          <code className="text-xs text-muted-foreground">Repeat</code>
          <AudioPlayerRepeat />
        </div>
        <div className="flex w-56 max-w-full flex-col gap-2">
          <code className="text-xs text-muted-foreground">Seek</code>
          <AudioPlayerSeek />
        </div>
        <div className="flex flex-col gap-2">
          <code className="text-xs text-muted-foreground">Time · elapsed</code>
          <AudioPlayerTime />
        </div>
        <div className="flex flex-col gap-2">
          <code className="text-xs text-muted-foreground">Time · duration</code>
          <AudioPlayerTime mode="duration" />
        </div>
        <div className="flex flex-col gap-2">
          <code className="text-xs text-muted-foreground">Time · remaining</code>
          <AudioPlayerTime mode="remaining" />
        </div>
        <div className="flex flex-col gap-2">
          <code className="text-xs text-muted-foreground">Mute</code>
          <AudioPlayerMute />
        </div>
        <div className="flex w-36 max-w-full flex-col gap-2">
          <code className="text-xs text-muted-foreground">Volume</code>
          <AudioPlayerVolume />
        </div>
        <div className="flex flex-col gap-2">
          <code className="text-xs text-muted-foreground">Speed</code>
          <AudioPlayerSpeed />
        </div>
        <div className="flex flex-col gap-2">
          <code className="text-xs text-muted-foreground">Download</code>
          <AudioPlayerDownload download="demo-audio.mp3" />
        </div>
        <div className="flex flex-col gap-2">
          <code className="text-xs text-muted-foreground">Controls</code>
          <AudioPlayerControls>
            <span className="text-sm">Your controls go here.</span>
          </AudioPlayerControls>
        </div>
        <div className="flex flex-col gap-2">
          <code className="text-xs text-muted-foreground">Footer</code>
          <AudioPlayerFooter className="m-0 p-0">
            <span className="text-sm">Your footer content.</span>
          </AudioPlayerFooter>
        </div>
        <div className="flex max-w-xs flex-col gap-2">
          <code className="text-xs text-muted-foreground">Status</code>
          <p className="text-xs text-muted-foreground">
            Reports readiness, playback, pause, completion, and errors.
          </p>
          <AudioPlayerStatus>
            {({ status, error }) => (status === 'error' ? error : status)}
          </AudioPlayerStatus>
        </div>
        <div className="flex w-72 max-w-full flex-col gap-2">
          <code className="text-xs text-muted-foreground">AudioPlayerSeek (wave)</code>
          <AudioPlayerSeek variant="wave" />
        </div>
        <div className="flex w-72 max-w-full flex-col gap-2">
          <code className="text-xs text-muted-foreground">AudioPlayerSeek (wave-filled)</code>
          <AudioPlayerSeek variant="wave-filled" />
        </div>
        <div className="flex flex-col gap-2">
          <code className="text-xs text-muted-foreground">AudioPlayerVisualizer</code>
          <AudioPlayerVisualizer />
        </div>
        <div className="flex max-w-sm flex-col gap-2">
          <code className="text-xs text-muted-foreground">AudioPlayerTranscript</code>
          <AudioPlayerTranscript>
            <AudioPlayerTranscriptCue start={0} end={5}>
              Sample annotation: opening section.
            </AudioPlayerTranscriptCue>
          </AudioPlayerTranscript>
          <code className="text-xs text-muted-foreground">AudioPlayerCaptions</code>
          <AudioPlayerCaptions
            cues={[{ start: 0, end: 5, text: 'Sample annotation: opening section.' }]}
          />
        </div>
        <div className="flex flex-col gap-2">
          <code className="text-xs text-muted-foreground">Previous / Next / Shuffle</code>
          <AudioPlayerControls>
            <AudioPlayerPrevious disabled />
            <AudioPlayerNext disabled />
            <AudioPlayerShuffle disabled />
          </AudioPlayerControls>
          <p className="text-xs text-muted-foreground">
            Connect playlist callbacks to enable these controls.
          </p>
        </div>
        <div className="flex max-w-full flex-col gap-2">
          <code className="text-xs text-muted-foreground">AudioPlayerQueue</code>
          <AudioPlayerQueue>
            <AudioPlayerQueueItem current>
              <AudioPlayerQueueSelect>Your audio · current track</AudioPlayerQueueSelect>
              <AudioPlayerQueueMove direction="up" disabled />
              <AudioPlayerQueueMove direction="down" disabled />
              <AudioPlayerQueueRemove disabled />
            </AudioPlayerQueueItem>
          </AudioPlayerQueue>
        </div>
        <div className="flex flex-col gap-2">
          <code className="text-xs text-muted-foreground">Sleep timer / A–B loop</code>
          <AudioPlayerControls>
            <AudioPlayerSleepTimer />
            <AudioPlayerLoopSegment
              start={0}
              end={5}
              active={false}
              onActiveChange={() => {}}
              disabled
            />
          </AudioPlayerControls>
          <p className="text-xs text-muted-foreground">
            Use the practice example for controlled loop interaction.
          </p>
        </div>
      </div>
    </AudioPlayer>
  );
}

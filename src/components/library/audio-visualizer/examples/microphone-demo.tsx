'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AudioVisualizer } from '@/components/library/audio-visualizer';
import { Button } from '@/components/library/button';
import { MicrophoneIcon, StopIcon } from '@/components/library/soft-icons';

export function AudioVisualizerMicrophoneDemo() {
  const [analyser, setAnalyser] = useState<AnalyserNode | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const request = useRef(0);
  const capture = useRef<{
    context: AudioContext;
    stream: MediaStream;
    source: MediaStreamAudioSourceNode;
    analyser: AnalyserNode;
    removeEndedListeners: () => void;
  } | null>(null);
  const opening = useRef<AudioContext | null>(null);

  const release = useCallback(() => {
    request.current++;
    const current = capture.current;
    capture.current = null;
    if (current) {
      current.removeEndedListeners();
      current.stream.getTracks().forEach((track) => {
        track.stop();
      });
      current.source.disconnect();
      current.analyser.disconnect();
      void current.context.close().catch(() => {});
    }
    if (opening.current) {
      void opening.current.close().catch(() => {});
      opening.current = null;
    }
  }, []);

  function stop() {
    release();
    setAnalyser(null);
    setPending(false);
  }

  useEffect(() => () => release(), [release]);

  async function start() {
    if (capture.current || opening.current) return;
    setError('');
    if (!navigator.mediaDevices?.getUserMedia || !window.AudioContext) {
      setError('Microphone access needs a supported browser on HTTPS or localhost.');
      return;
    }
    const version = ++request.current;
    setPending(true);
    let context: AudioContext | null = null;
    let stream: MediaStream | null = null;
    try {
      context = new AudioContext();
      opening.current = context;
      // Activate in the click gesture, before waiting for microphone permission.
      await context.resume();
      if (version !== request.current) return;
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (version !== request.current) {
        stream.getTracks().forEach((track) => {
          track.stop();
        });
        return;
      }
      const node = context.createAnalyser();
      node.fftSize = 8192;
      node.minDecibels = -92;
      node.maxDecibels = -12;
      node.smoothingTimeConstant = 0.68;
      const source = context.createMediaStreamSource(stream);
      source.connect(node);
      // No destination connection: the microphone is never played back through speakers.
      const tracks = stream.getAudioTracks();
      const ended = () => {
        // A queued event from an older capture must not stop a newer session.
        if (version === request.current) stop();
      };
      capture.current = {
        context,
        stream,
        source,
        analyser: node,
        removeEndedListeners: () => {
          for (const track of tracks) track.removeEventListener('ended', ended);
        },
      };
      opening.current = null;
      for (const track of tracks) track.addEventListener('ended', ended, { once: true });
      setAnalyser(node);
    } catch (cause) {
      stream?.getTracks().forEach((track) => {
        track.stop();
      });
      if (context && context.state !== 'closed') void context.close().catch(() => {});
      if (version !== request.current) return;
      opening.current = null;
      setError(
        cause instanceof DOMException && cause.name === 'NotAllowedError'
          ? 'Microphone access was denied. Allow it in your browser settings and try again.'
          : cause instanceof DOMException && cause.name === 'NotFoundError'
            ? 'No microphone was found. Connect one and try again.'
            : 'The microphone could not start. Check whether another application is using it.',
      );
    } finally {
      if (version === request.current) setPending(false);
    }
  }

  return (
    <section aria-label="Voice visualizer" className="w-full max-w-xl space-y-4">
      <AudioVisualizer analyserNode={analyser} variant="wave" barCount={48} className="h-48" />
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button
          disabled={Boolean(analyser) || pending}
          onClick={() => {
            void start();
          }}
        >
          <MicrophoneIcon aria-hidden="true" /> Start microphone
        </Button>
        <Button variant="outline" disabled={!analyser && !pending} size={'icon'} onClick={stop}>
          <StopIcon aria-hidden="true" />
        </Button>
      </div>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </section>
  );
}

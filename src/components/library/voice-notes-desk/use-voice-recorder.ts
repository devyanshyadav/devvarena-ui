'use client';

import { useEffect, useRef, useState } from 'react';
import { useDeviceAccess } from '@/hooks/use-device-access';

const recordingLimit = 20 * 60 * 1000;

function useVoiceRecorder(onRecord: (audio: Blob) => void) {
  const { devices, start, stop } = useDeviceAccess();
  const [phase, setPhase] = useState<'idle' | 'requesting' | 'recording' | 'paused' | 'saving'>(
    'idle',
  );
  const [elapsed, setElapsed] = useState(0);
  const [error, setError] = useState<string>();
  const recorder = useRef<MediaRecorder | null>(null);
  const pending = useRef(false);
  const clock = useRef({ startedAt: 0, elapsedMs: 0 });
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  useEffect(
    () => () => {
      clearInterval(timer.current);
      const active = recorder.current;
      if (active) {
        active.onstop = null;
        active.ondataavailable = null;
        active.onerror = null;
        if (active.state !== 'inactive') active.stop();
      }
    },
    [],
  );

  async function record() {
    if (recorder.current || pending.current) return;
    setError(undefined);
    if (typeof MediaRecorder === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setError('Recording needs a browser with microphone access on HTTPS or localhost.');
      return;
    }

    pending.current = true;
    setPhase('requesting');
    const stream = await start('microphone');
    pending.current = false;
    if (!stream) {
      setPhase('idle');
      return;
    }

    try {
      const active = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      clock.current = { startedAt: performance.now(), elapsedMs: 0 };
      recorder.current = active;
      active.ondataavailable = ({ data }) => {
        if (data.size) chunks.push(data);
      };
      active.onerror = () => {
        active.onstop = null;
        clearInterval(timer.current);
        recorder.current = null;
        stop('microphone');
        setPhase('idle');
        setError('The microphone recording was interrupted. Try recording again.');
      };
      active.onstop = () => {
        clearInterval(timer.current);
        recorder.current = null;
        stop('microphone');
        setPhase('idle');
        const audio = new Blob(chunks, { type: active.mimeType || chunks[0]?.type });
        if (audio.size) onRecord(audio);
        else setError('No audio was captured. Try recording again.');
      };
      // Emit the completed file at stop so native WebM finalization can write its duration.
      active.start();
      setElapsed(0);
      setPhase('recording');
      timer.current = setInterval(() => {
        if (active.state !== 'recording') return;
        const elapsedMs = clock.current.elapsedMs + performance.now() - clock.current.startedAt;
        setElapsed(Math.floor(elapsedMs / 1000));
        if (elapsedMs >= recordingLimit) {
          setPhase('saving');
          active.stop();
        }
      }, 250);
    } catch {
      recorder.current = null;
      stop('microphone');
      setPhase('idle');
      setError('Could not start recording. Check microphone access and try again.');
    }
  }

  function togglePause() {
    const active = recorder.current;
    if (active?.state === 'recording') {
      active.pause();
      clock.current.elapsedMs += performance.now() - clock.current.startedAt;
      setElapsed(Math.floor(clock.current.elapsedMs / 1000));
      setPhase('paused');
    } else if (active?.state === 'paused') {
      active.resume();
      clock.current.startedAt = performance.now();
      setPhase('recording');
    }
  }

  function finish() {
    const active = recorder.current;
    if (!active || active.state === 'inactive') return;
    setPhase('saving');
    active.stop();
  }

  return {
    elapsed,
    error: error ?? (phase === 'idle' ? devices.microphone.error : null),
    finish,
    phase,
    record,
    stream: devices.microphone.stream,
    togglePause,
  };
}

export { useVoiceRecorder };

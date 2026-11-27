'use client';

import type { AgentSignal } from './home-agent-activity';

export const SIGNAL_DURATION_MS = 1100;
export const SIGNAL_IMPACT_MS = 860;

const ladderPath = 'M 4 22 H 112 Q 120 22 120 30 V 40 Q 120 48 128 48 H 236';

const signalKeyframes =
  '@keyframes agent-ladder-forward{0%{stroke-dashoffset:20;opacity:0}8%{opacity:1}90%{opacity:1}100%{stroke-dashoffset:-100;opacity:0}}@keyframes agent-ladder-reverse{0%{stroke-dashoffset:-100;opacity:0}8%{opacity:1}90%{opacity:1}100%{stroke-dashoffset:20;opacity:0}}@keyframes agent-signal-node{0%{transform:scale(1);opacity:0}30%{transform:scale(2);opacity:1}100%{transform:scale(1);opacity:0}}';

function HomeAgentSignalLine({
  signals,
  onSignalComplete,
}: {
  signals: AgentSignal[];
  onSignalComplete: (id: number) => void;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative hidden h-16 min-w-12 flex-1 sm:block"
    >
      <style href="agent-signal-line" precedence="components">
        {signalKeyframes}
      </style>
      <svg
        aria-hidden="true"
        viewBox="0 0 240 64"
        preserveAspectRatio="none"
        className="size-full overflow-visible rtl:-scale-x-100"
      >
        <path
          d={ladderPath}
          fill="none"
          stroke="var(--border)"
          strokeOpacity={0.75}
          strokeWidth={1.25}
          vectorEffect="non-scaling-stroke"
        />
        {signals.map((signal) => {
          const isForward = signal.direction === 'to-control';
          const beamClass = isForward
            ? 'motion-safe:animate-[agent-ladder-forward_1100ms_cubic-bezier(0.32,0,0.24,1)_forwards]'
            : 'motion-safe:animate-[agent-ladder-reverse_1100ms_cubic-bezier(0.32,0,0.24,1)_forwards]';
          return (
            <g key={signal.id} className="motion-reduce:hidden">
              <path
                d={ladderPath}
                pathLength={100}
                fill="none"
                stroke="var(--primary)"
                strokeOpacity={0.35}
                strokeWidth={6}
                strokeLinecap="round"
                strokeDasharray="20 120"
                vectorEffect="non-scaling-stroke"
                style={{ filter: 'blur(3px)' }}
                className={beamClass}
              />
              <path
                d={ladderPath}
                pathLength={100}
                fill="none"
                stroke="var(--primary)"
                strokeWidth={2}
                strokeLinecap="round"
                strokeDasharray="20 120"
                vectorEffect="non-scaling-stroke"
                className={beamClass}
                onAnimationEnd={() => onSignalComplete(signal.id)}
              />
            </g>
          );
        })}
      </svg>
      <span className="absolute start-0 top-[22px] flex size-2.5 -translate-y-1/2 items-center justify-center">
        <span className="size-1.5 rounded-full bg-border" />
        {signals.map((signal) => (
          <span
            key={`start-${signal.id}`}
            style={{
              animationDelay: signal.direction === 'to-control' ? '0ms' : `${SIGNAL_IMPACT_MS}ms`,
            }}
            className="absolute inset-0 rounded-full bg-primary/85 opacity-0 motion-reduce:hidden motion-safe:animate-[agent-signal-node_520ms_cubic-bezier(0.22,1,0.36,1)_forwards]"
          />
        ))}
      </span>
      <span className="absolute end-0 top-[48px] flex size-2.5 -translate-y-1/2 items-center justify-center">
        <span className="size-1.5 rounded-full bg-border" />
        {signals.map((signal) => (
          <span
            key={`end-${signal.id}`}
            style={{
              animationDelay: signal.direction === 'to-control' ? `${SIGNAL_IMPACT_MS}ms` : '0ms',
            }}
            className="absolute inset-0 rounded-full bg-primary/85 opacity-0 motion-reduce:hidden motion-safe:animate-[agent-signal-node_520ms_cubic-bezier(0.22,1,0.36,1)_forwards]"
          />
        ))}
      </span>
    </div>
  );
}

export { HomeAgentSignalLine };

'use client';

import {
  type CSSProperties,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { AccordionHorizontalDemo } from '@/components/library/accordion/examples/horizontal-demo';
import { AccordionNestedDemo } from '@/components/library/accordion/examples/nested-demo';
import { AccountMenuExpandingDemo } from '@/components/library/account-menu/examples/expanding-demo';
import { AlertStripeDemo } from '@/components/library/alert/examples/stripe-demo';
import { AudioPlayerRecordDemo } from '@/components/library/audio-player/examples/record-demo';
import { AudioVisualizerMicrophoneDemo } from '@/components/library/audio-visualizer/examples/microphone-demo';
import { BadgeDemo } from '@/components/library/badge/examples/demo';
import { ButtonDemo } from '@/components/library/button/examples/demo';
import { CardDemo } from '@/components/library/card/examples/demo';
import { CheckboxStatesDemo } from '@/components/library/checkbox/examples/states';
import { CodeBlockDiffDemo } from '@/components/library/code-block/examples/diff-demo';
import { CollapsibleDemo } from '@/components/library/collapsible/examples/demo';
import { ComboboxCreatableTagsDemo } from '@/components/library/combobox/examples/creatable-tags';
import { CommandNestedPagesDemo } from '@/components/library/command/examples/nested-pages';
import { DatePickerTimeDemo } from '@/components/library/date-picker/examples/time-demo';
import { DeviceAccessDemo } from '@/components/library/device-access/examples/demo';
import { EnergySliderDemo } from '@/components/library/energy-slider/examples/demo';
import { FileUploadSingleDemo } from '@/components/library/file-upload/examples/variants';
import { InputFormDemo } from '@/components/library/input/examples/form-demo';
import { InputGroupDemo } from '@/components/library/input-group/examples/demo';
import { NotificationInboxDemo } from '@/components/library/notification-inbox/examples/demo';
import { NumberInputDemo } from '@/components/library/number-input/examples/demo';
import { OTPInputDemo } from '@/components/library/otp-input/examples/demo';
import { PaginationDemo } from '@/components/library/pagination/examples/demo';
import { ProgressLiveTransferDemo } from '@/components/library/progress/examples/live-transfer';
import { RadioFormDemo } from '@/components/library/radio/examples/form-demo';
import { RatingReviewFormDemo } from '@/components/library/rating/examples/review-form';
import { SliderVariantsDemo } from '@/components/library/slider/examples/variants';
import { SwitchRenderingDemo } from '@/components/library/switch/examples/rendering';
import { TextareaFormDemo } from '@/components/library/textarea/examples/form';
import { TimeInputSegmentsDemo } from '@/components/library/time-input/examples/segments';
import { TimelineFeedDemo } from '@/components/library/timeline/examples/navigation-demo';
import { ToggleDemo } from '@/components/library/toggle/examples/demo';
import { TokenInputFormDemo } from '@/components/library/token-input/examples/form-demo';
import { TooltipDemo } from '@/components/library/tooltip/examples/demo';
import { TreeCheckboxesDemo } from '@/components/library/tree/examples/checkboxes';
import { WalletCardDemo } from '@/components/library/wallet-card/examples/demo';

const columns = 4;
const initialTile = 8;
const rotationInterval = 4200;
const travelDuration = 1200;
const zoomFrames = [{ scale: 1 }, { scale: 0.88, offset: 0.42 }, { scale: 1 }];
const tiles = [
  {
    label: 'Release pipeline',
    slug: 'release-pipeline',
    content: (
      <div className="min-w-[32rem] [zoom:0.41] @min-[24rem]:[zoom:0.58] @min-[32rem]:[zoom:0.7]">
        <AccordionHorizontalDemo initialPhase="canary" />
      </div>
    ),
  },
  {
    label: 'Nested accordion',
    slug: 'nested-accordion',
    content: (
      <div className="w-full">
        <AccordionNestedDemo />
      </div>
    ),
  },
  {
    label: 'Account menu',
    slug: 'account-menu',
    content: (
      <div className="w-full">
        <AccountMenuExpandingDemo />
      </div>
    ),
  },
  {
    label: 'Alerts',
    slug: 'alert',
    content: (
      <div className="w-full">
        <AlertStripeDemo />
      </div>
    ),
  },
  {
    label: 'Record player',
    slug: 'audio-player',
    content: (
      <div className="w-full min-w-0">
        <AudioPlayerRecordDemo />
      </div>
    ),
  },
  {
    label: 'Microphone visualizer',
    slug: 'audio-visualizer',
    content: (
      <div className="w-full [zoom:0.8]">
        <AudioVisualizerMicrophoneDemo />
      </div>
    ),
  },
  {
    label: 'Badges',
    slug: 'badge',
    content: (
      <div className="w-full">
        <BadgeDemo />
      </div>
    ),
  },
  {
    label: 'Buttons',
    slug: 'button',
    content: (
      <div className="w-full">
        <ButtonDemo />
      </div>
    ),
  },
  {
    label: 'Job card',
    slug: 'card',
    content: (
      <div className="w-full [zoom:0.85]">
        <CardDemo />
      </div>
    ),
  },
  { label: 'Checkbox states', slug: 'checkbox', content: <CheckboxStatesDemo /> },
  {
    label: 'Code diff',
    slug: 'code-block',
    content: (
      <div className="w-full min-w-0 overflow-hidden [zoom:0.8]">
        <CodeBlockDiffDemo />
      </div>
    ),
  },
  {
    label: 'Order details',
    slug: 'collapsible',
    content: (
      <div className="w-full">
        <CollapsibleDemo />
      </div>
    ),
  },
  {
    label: 'Issue labels',
    slug: 'combobox',
    content: (
      <div className="w-full [zoom:0.85]">
        <ComboboxCreatableTagsDemo />
      </div>
    ),
  },
  {
    label: 'Command menu',
    slug: 'command',
    content: (
      <div className="w-full [zoom:0.8]">
        <CommandNestedPagesDemo />
      </div>
    ),
  },
  {
    label: 'Date and time',
    slug: 'date-picker',
    content: (
      <div className="min-w-64 [zoom:0.76] @min-[24rem]:[zoom:0.9]">
        <DatePickerTimeDemo />
      </div>
    ),
  },
  {
    label: 'Device access',
    slug: 'device-access',
    content: (
      <div className="w-full [zoom:0.72]">
        <DeviceAccessDemo />
      </div>
    ),
  },
  {
    label: 'Energy slider',
    slug: 'energy-slider',
    content: (
      <div className="w-full [zoom:0.85]">
        <EnergySliderDemo />
      </div>
    ),
  },
  {
    label: 'Portfolio upload',
    slug: 'file-upload',
    content: (
      <div className="w-full [zoom:0.68]">
        <FileUploadSingleDemo />
      </div>
    ),
  },
  {
    label: 'Invite form',
    slug: 'input',
    content: (
      <div className="w-full [zoom:0.85]">
        <InputFormDemo />
      </div>
    ),
  },
  {
    label: 'API request input',
    slug: 'input-group',
    content: (
      <div className="w-full min-w-0 [zoom:0.72] @min-[24rem]:[zoom:0.85]">
        <InputGroupDemo />
      </div>
    ),
  },
  {
    label: 'Notification inbox',
    slug: 'notification-inbox',
    content: (
      <div className="w-full min-w-80 [zoom:0.64] @min-[24rem]:[zoom:0.72]">
        <NotificationInboxDemo />
      </div>
    ),
  },
  {
    label: 'Quantity',
    slug: 'number-input',
    content: (
      <div className="w-full max-w-56 [zoom:0.9]">
        <NumberInputDemo />
      </div>
    ),
  },
  {
    label: 'Verification code',
    slug: 'otp-input',
    content: (
      <div className="min-w-72 [zoom:0.67] @min-[24rem]:[zoom:0.85]">
        <OTPInputDemo />
      </div>
    ),
  },
  {
    label: 'Pagination',
    slug: 'pagination',
    content: (
      <div className="[zoom:0.53] @min-[24rem]:[zoom:0.75] @min-[32rem]:[zoom:0.9]">
        <PaginationDemo />
      </div>
    ),
  },
  {
    label: 'Wallet card',
    slug: 'wallet-card',
    content: (
      <div className="w-full [zoom:0.8]">
        <WalletCardDemo />
      </div>
    ),
  },
  {
    label: 'Checkbox tree',
    slug: 'tree',
    content: (
      <div className="w-full max-w-56 [zoom:0.9]">
        <TreeCheckboxesDemo />
      </div>
    ),
  },
  { label: 'Tooltips', slug: 'tooltip', content: <TooltipDemo /> },
  {
    label: 'Token input',
    slug: 'token-input',
    content: (
      <div className="w-full [zoom:0.8]">
        <TokenInputFormDemo />
      </div>
    ),
  },
  {
    label: 'Toggles',
    slug: 'toggle',
    content: (
      <div className="[zoom:0.83]">
        <ToggleDemo />
      </div>
    ),
  },
  {
    label: 'Timeline feed',
    slug: 'timeline',
    content: (
      <div className="w-full [zoom:0.82]">
        <TimelineFeedDemo />
      </div>
    ),
  },
  { label: 'Time input', slug: 'time-input', content: <TimeInputSegmentsDemo /> },
  {
    label: 'Incident report',
    slug: 'textarea',
    content: (
      <div className="w-full [zoom:0.76]">
        <TextareaFormDemo />
      </div>
    ),
  },
  { label: 'Switch', slug: 'switch', content: <SwitchRenderingDemo defaultChecked /> },
  {
    label: 'Sliders',
    slug: 'slider',
    content: (
      <div className="w-full [zoom:0.85]">
        <SliderVariantsDemo />
      </div>
    ),
  },
  {
    label: 'Delivery rating',
    slug: 'rating',
    content: (
      <div className="w-full [zoom:0.74]">
        <RatingReviewFormDemo />
      </div>
    ),
  },
  {
    label: 'Delivery updates',
    slug: 'radio',
    content: (
      <div className="w-full [zoom:0.8]">
        <RadioFormDemo />
      </div>
    ),
  },
  {
    label: 'Upload progress',
    slug: 'progress',
    content: (
      <div className="w-full min-w-0 [zoom:0.72]">
        <ProgressLiveTransferDemo startComplete />
      </div>
    ),
  },
];

const tileIndices = tiles.map((_, index) => index);

const masonryColumns = Array.from({ length: columns }, (_, colIndex) =>
  tiles.map((tile, index) => ({ tile, index })).filter(({ index }) => index % columns === colIndex),
);

function getRelativeCenter(el: HTMLElement, ancestor: HTMLElement) {
  let x = el.offsetWidth / 2;
  let y = el.offsetHeight / 2;
  let current: HTMLElement | null = el;
  while (current && current !== ancestor) {
    x += current.offsetLeft;
    y += current.offsetTop;
    current = current.offsetParent as HTMLElement | null;
  }
  return { x, y };
}

function HomeShowcase() {
  const [active, setActive] = useState(initialTile);
  const [cameraPos, setCameraPos] = useState<{ x: number; y: number } | null>(null);
  const [ready, setReady] = useState(false);
  const cycle = useRef({
    last: initialTile,
    remaining: tileIndices.filter((index) => index !== initialTile),
  });
  const [reducedMotion, setReducedMotion] = useState(true);
  const stage = useRef<HTMLDivElement>(null);
  const zoomLayer = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);

  const syncCamera = useCallback((targetIndex: number) => {
    const canvas = canvasRef.current;
    const tile = tileRefs.current[targetIndex];
    if (!canvas || !tile) return;
    setCameraPos(getRelativeCenter(tile, canvas));
  }, []);

  useLayoutEffect(() => {
    syncCamera(active);
    if (!ready) {
      const frame = window.requestAnimationFrame(() => setReady(true));
      return () => window.cancelAnimationFrame(frame);
    }
  }, [active, ready, syncCamera]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => syncCamera(active));
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [active, syncCamera]);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setReducedMotion(preference.matches);
    syncPreference();
    preference.addEventListener('change', syncPreference);
    return () => preference.removeEventListener('change', syncPreference);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    let zoom: Animation | undefined;
    const timer = window.setInterval(() => {
      if (document.hidden || stage.current?.matches(':hover, :active, :focus-within')) return;
      zoom = zoomLayer.current?.animate(zoomFrames, {
        duration: travelDuration,
        easing: 'ease-in-out',
      });
      const rotation = cycle.current;
      const available = rotation.remaining.length
        ? rotation.remaining
        : tileIndices.filter((index) => index !== rotation.last);
      const next = available[Math.floor(Math.random() * available.length)];
      rotation.remaining = (rotation.remaining.length ? available : tileIndices).filter(
        (index) => index !== next,
      );
      rotation.last = next;
      setActive(next);
    }, rotationInterval);

    return () => {
      window.clearInterval(timer);
      zoom?.cancel();
    };
  }, [reducedMotion]);

  const camera = {
    '--travel-duration': `${travelDuration}ms`,
    transform: cameraPos
      ? `translate(${-cameraPos.x}px, ${-cameraPos.y}px)`
      : 'translate(-50%, -50%)',
  } as CSSProperties;

  const stageMaskStyle: CSSProperties = {
    maskImage:
      'linear-gradient(to right, transparent 0%, black 16%, black 84%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)',
    maskComposite: 'intersect',
    WebkitMaskImage:
      'linear-gradient(to right, transparent 0%, black 16%, black 84%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)',
    WebkitMaskComposite: 'source-in',
  };

  return (
    <section aria-label="Live component showcase" className="min-w-0">
      <div
        ref={stage}
        style={stageMaskStyle}
        className="@container relative isolate h-[24rem] overflow-hidden sm:h-[31rem] xl:h-[37rem] [--tile-gap:1.5rem] [--tile-width:min(88cqw,26rem)]"
      >
        <div ref={zoomLayer} className="absolute inset-0">
          <div
            ref={canvasRef}
            className={`absolute top-1/2 left-1/2 flex items-start gap-(--tile-gap) ${ready ? 'motion-safe:transition-transform motion-safe:duration-(--travel-duration) motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]' : ''}`}
            style={camera}
          >
            {masonryColumns.map((column, colIndex) => (
              <div
                // biome-ignore lint/suspicious/noArrayIndexKey: Fixed masonry column positions.
                key={colIndex}
                className="flex w-(--tile-width) min-w-(--tile-width) shrink-0 flex-col gap-(--tile-gap)"
              >
                {column.map(({ tile: { label, slug, content }, index }) => (
                  <div
                    key={slug}
                    ref={(node) => {
                      tileRefs.current[index] = node;
                    }}
                    data-preview={slug}
                    inert={index !== active}
                    data-featured={index === active ? '' : undefined}
                    className="flex min-h-60 min-w-(--tile-width) flex-col overflow-hidden rounded-xl bg-muted/50 opacity-55 motion-safe:transition-[scale,opacity] motion-safe:duration-(--travel-duration) motion-safe:ease-out data-featured:z-10 data-featured:scale-[1.06] data-featured:opacity-100  sm:min-h-64"
                  >
                    <div className="flex min-w-0 flex-1 items-center justify-center px-4 py-4 sm:px-5">
                      <div className="flex w-full min-w-0 items-center justify-center [&>div]:flex [&>div]:justify-center">
                        {content}
                      </div>
                    </div>
                    <div className="px-4 py-2.5 text-xs font-medium text-muted-foreground">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export { HomeShowcase };

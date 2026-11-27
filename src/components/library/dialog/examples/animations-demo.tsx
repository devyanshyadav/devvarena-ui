'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import {
  Dialog,
  type DialogAnimation,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/library/dialog';
import { SparkleIcon } from '@/components/library/soft-icons';

const animations: {
  id: DialogAnimation;
  label: string;
  description: string;
  behavior: string;
}[] = [
  {
    id: 'scale',
    label: 'Soft Scale',
    description:
      'Crisp 0.96 to 1.00 scale with subtle 6px lift, 2px blur dissolve, and smooth deceleration.',
    behavior: 'Default balanced preset recommended for general modals, confirmations, and alerts.',
  },
  {
    id: 'slide-up',
    label: 'Slide Up',
    description:
      'Seamless 32px vertical glide from below with micro-scale settling and synchronized backdrop fade.',
    behavior:
      'Delivers a native app-like sheet sensation, ideal for bottom workflows and action prompts.',
  },
  {
    id: 'slide-down',
    label: 'Slide Down',
    description:
      'Enters gracefully from above with a negative translation offset and crisp deceleration.',
    behavior:
      'Best suited for search palettes, quick commands, and top-oriented contextual actions.',
  },
  {
    id: 'zoom',
    label: 'Perspective Zoom',
    description:
      'Blooms into focus from 0.88 scale with an expanded 5px blur and tactile spring timing.',
    behavior:
      'High-impact presentation suited for rich media inspectors, milestones, and achievements.',
  },
  {
    id: 'perspective',
    label: '3D Perspective',
    description:
      'Architectural 8-degree X-axis tilt that unfolds smoothly into plane with GPU-composited depth.',
    behavior:
      'Distinctive spatial reveal tailored for feature showcases, onboarding, and visual previews.',
  },
  {
    id: 'fade',
    label: 'Pure Dissolve',
    description:
      'Fluid opacity and blur transition without positional translation or scaling transforms.',
    behavior: 'Clean editorial feel, ideal when spatial motion would distract from dense text.',
  },
  {
    id: 'none',
    label: 'Instant',
    description: 'Zero transitions for immediate appearance and exit without motion delay.',
    behavior: 'Optimized for high-speed workflows or callers that bypass transitions entirely.',
  },
];

function DialogAnimationsDemo() {
  const [activeAnimation, setActiveAnimation] = useState<DialogAnimation>('scale');
  const [open, setOpen] = useState(false);

  const currentPreset = animations.find((a) => a.id === activeAnimation) ?? animations[0];

  return (
    <div className="flex flex-wrap items-center gap-2">
      {animations.map((preset) => (
        <Button
          key={preset.id}
          type="button"
          variant={preset.id === 'scale' ? 'primary' : 'outline'}
          size="sm"
          onClick={() => {
            setActiveAnimation(preset.id);
            setOpen(true);
          }}
        >
          <SparkleIcon aria-hidden="true" />
          {preset.label}
        </Button>
      ))}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent animation={activeAnimation}>
          <DialogHeader>
            <div className="flex items-center gap-2">
              <span className="flex size-7 items-center justify-center rounded-md bg-primary/10 text-primary">
                <SparkleIcon aria-hidden="true" className="size-4" />
              </span>
              <DialogTitle>{currentPreset.label} animation</DialogTitle>
            </div>
            <DialogDescription>{currentPreset.description}</DialogDescription>
          </DialogHeader>

          <DialogBody className="space-y-3">
            <div className="rounded-xl border border-border/80 bg-muted/40 p-4 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-foreground">Preset key</span>
                <code className="font-mono text-primary font-semibold">
                  animation=&quot;{activeAnimation}&quot;
                </code>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {currentPreset.behavior}
              </p>
            </div>
            <p className="text-xs text-muted-foreground">
              Close and trigger other presets to compare arrival deceleration and exit velocity.
            </p>
          </DialogBody>

          <DialogFooter separator>
            <DialogClose type="button" variant="outline" size="md">
              Close
            </DialogClose>
            <DialogClose type="button" variant="primary" size="md">
              Done
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export { DialogAnimationsDemo };

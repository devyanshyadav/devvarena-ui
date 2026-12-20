'use client';

import { useState } from 'react';
import { FunnelChart, type FunnelChartProps } from '@/components/library/funnel-chart';
import { Separator } from '@/components/library/separator';
import { Slider } from '@/components/library/slider';
import { Toggle, ToggleGroup } from '@/components/library/toggle';

const stages = [
  { id: 'signup', label: 'Signed up', value: 1240, color: 'var(--chart-1)' },
  { id: 'verify', label: 'Verified email', value: 1030, color: 'var(--chart-2)' },
  { id: 'setup', label: 'Set up workspace', value: 690, color: 'var(--chart-3)' },
  { id: 'invite', label: 'Invited teammate', value: 410, color: 'var(--chart-4)' },
];
const defaults = {
  orientation: 'vertical',
  edges: 'curved',
  layers: 3,
  gap: 3,
} satisfies Partial<FunnelChartProps>;

function FunnelChartOnboardingDemo() {
  const [settings, setSettings] = useState<Partial<FunnelChartProps>>(defaults);

  return (
    <div className="grid w-full max-w-2xl min-w-0 justify-items-center gap-4">
      <FunnelChart
        label="Workspace activation"
        stages={stages}
        {...settings}
        className={settings.orientation === 'horizontal' ? 'h-90 max-w-2xl' : 'h-[50vh] max-w-md'}
      />
      <br />
      <Separator />
      <div className="grid w-full min-w-0 gap-3 sm:grid-cols-2">
        <ToggleGroup
          size="sm"
          aria-label="Orientation"
          deselectable={false}
          value={[settings.orientation ?? defaults.orientation]}
          onValueChange={([orientation]: NonNullable<FunnelChartProps['orientation']>[]) =>
            setSettings((value) => ({ ...value, orientation }))
          }
        >
          <Toggle value="horizontal">Horizontal</Toggle>
          <Toggle value="vertical">Vertical</Toggle>
        </ToggleGroup>
        <ToggleGroup
          size="sm"
          aria-label="Edges"
          deselectable={false}
          value={[settings.edges ?? defaults.edges]}
          onValueChange={([edges]: NonNullable<FunnelChartProps['edges']>[]) =>
            setSettings((value) => ({ ...value, edges }))
          }
        >
          <Toggle value="curved">Curved</Toggle>
          <Toggle value="straight">Straight</Toggle>
        </ToggleGroup>
        <Slider
          label="Layers"
          min={1}
          max={5}
          value={settings.layers ?? defaults.layers}
          onValueChange={(layers) => setSettings((value) => ({ ...value, layers }))}
        />
        <Slider
          label="Gap"
          min={0}
          max={16}
          value={settings.gap ?? defaults.gap}
          onValueChange={(gap) => setSettings((value) => ({ ...value, gap }))}
        />
      </div>
    </div>
  );
}

export { FunnelChartOnboardingDemo };

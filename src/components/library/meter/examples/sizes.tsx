'use client';

import { useState } from 'react';
import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from '@/components/library/meter';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/devvarena-ui';

function MeterSizesDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');
  return (
    <ExampleSizeLayout label="Meter size" size={size} onSizeChange={setSize}>
      <Meter aria-label="Monthly quota" value={72} size={size} className="max-w-sm">
        <MeterLabel>Monthly quota</MeterLabel>
        <MeterValue />
        <MeterTrack>
          <MeterIndicator />
        </MeterTrack>
      </Meter>
    </ExampleSizeLayout>
  );
}

export { MeterSizesDemo };

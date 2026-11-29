'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from '@/components/library/meter';

function MeterDemo() {
  const [used, setUsed] = useState(68);
  return (
    <div className="grid w-full max-w-sm gap-5">
      <Meter
        aria-label="Workspace storage"
        value={used}
        max={100}
        format={(value) => `${value} GB of 100 GB`}
        getValueLabel={(value) => `${value} gigabytes used out of 100 gigabytes`}
      >
        <MeterLabel>Workspace storage</MeterLabel>
        <MeterValue />
        <MeterTrack>
          <MeterIndicator />
        </MeterTrack>
      </Meter>
      <p className="text-sm text-muted-foreground">
        Shared documents and project assets count toward your workspace quota.
      </p>
      <Button variant="outline" onClick={() => setUsed((value) => (value === 68 ? 42 : 68))}>
        Toggle archived files
      </Button>
    </div>
  );
}

export { MeterDemo };

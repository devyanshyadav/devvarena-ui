'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Button } from '@/components/library/button';
import {
  ImageComparison,
  ImageComparisonAfter,
  ImageComparisonBefore,
  ImageComparisonHandle,
  ImageComparisonViewport,
} from '@/components/library/image-comparison';

const scene =
  'https://res.cloudinary.com/dblq1ue8e/image/upload/v1793640360/ba12555a-5ceb-400b-9ac3-46de6d114428_1_afrd1f.png';

export function ImageComparisonControlledDemo() {
  const [value, setValue] = useState(50);
  const [committedValue, setCommittedValue] = useState(50);

  return (
    <div className="grid w-full max-w-2xl gap-3">
      <ImageComparison
        value={value}
        onValueChange={setValue}
        onValueCommit={setCommittedValue}
        step={5}
        largeStep={25}
      >
        <ImageComparisonViewport followPointer={false}>
          <ImageComparisonAfter label="Grayscale">
            <Image
              width={1200}
              height={750}
              src={scene}
              alt="Mountain lake and cabin in grayscale"
              className="grayscale"
              draggable={false}
            />
          </ImageComparisonAfter>
          <ImageComparisonBefore label="Original">
            <Image
              width={1200}
              height={750}
              src={scene}
              alt="Mountain lake and cabin in color"
              draggable={false}
            />
          </ImageComparisonBefore>
          <ImageComparisonHandle aria-label="Compare original and grayscale" />
        </ImageComparisonViewport>
      </ImageComparison>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <output className="text-sm text-muted-foreground">
          {value}% original · Last committed {committedValue}%
        </output>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setValue(50);
            setCommittedValue(50);
          }}
        >
          Reset reveal
        </Button>
      </div>
    </div>
  );
}

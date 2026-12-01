'use client';

import Image from 'next/image';
import {
  ImageComparison,
  ImageComparisonAfter,
  ImageComparisonBefore,
  ImageComparisonHandle,
  ImageComparisonViewport,
} from '@/components/library/image-comparison';

const afterSrc =
  'https://res.cloudinary.com/dblq1ue8e/image/upload/v1793640201/7ce34187-7cf0-448c-b43a-ef361f3807c3_1_g6jdnt.png';
const beforeSrc =
  'https://res.cloudinary.com/dblq1ue8e/image/upload/v1793640360/ba12555a-5ceb-400b-9ac3-46de6d114428_1_afrd1f.png';

export function ImageComparisonStatesDemo() {
  return (
    <div className="grid w-full max-w-2xl gap-4 md:grid-cols-2">
      <div className="space-y-1.5">
        <p className="text-xs font-medium text-muted-foreground">Disabled</p>
        <ImageComparison className="max-w-sm" defaultValue={35} disabled>
          <ImageComparisonViewport>
            <ImageComparisonAfter label="After">
              <Image
                width={1200}
                height={750}
                src={afterSrc}
                alt="Color-graded lake"
                draggable={false}
              />
            </ImageComparisonAfter>
            <ImageComparisonHandle aria-label="Disabled comparison" />
            <ImageComparisonBefore label="Before">
              <Image
                width={1200}
                height={750}
                src={beforeSrc}
                alt="Original lake"
                draggable={false}
              />
            </ImageComparisonBefore>
          </ImageComparisonViewport>
        </ImageComparison>
      </div>

      <div className="space-y-1.5">
        <p className="text-xs font-medium text-muted-foreground">Read-only</p>
        <ImageComparison className="max-w-sm" defaultValue={65} readOnly>
          <ImageComparisonViewport>
            <ImageComparisonAfter label="After">
              <Image
                width={1200}
                height={750}
                src={afterSrc}
                alt="Color-graded lake"
                draggable={false}
              />
            </ImageComparisonAfter>
            <ImageComparisonHandle aria-label="Read-only comparison" />
            <ImageComparisonBefore label="Before">
              <Image
                width={1200}
                height={750}
                src={beforeSrc}
                alt="Original lake"
                draggable={false}
              />
            </ImageComparisonBefore>
          </ImageComparisonViewport>
        </ImageComparison>
      </div>
    </div>
  );
}

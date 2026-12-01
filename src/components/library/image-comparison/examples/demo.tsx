import Image from 'next/image';
import {
  ImageComparison,
  ImageComparisonAfter,
  ImageComparisonBefore,
  ImageComparisonHandle,
  ImageComparisonViewport,
} from '@/components/library/image-comparison';

export function ImageComparisonDemo() {
  return (
    <div className="w-full max-w-3xl space-y-3">
      <ImageComparison className={"mx-auto"} defaultValue={45}>
        <ImageComparisonViewport>
          <ImageComparisonAfter label="After">
            <Image
              width={1200}
              height={750}
              src="https://res.cloudinary.com/dblq1ue8e/image/upload/v1793640201/7ce34187-7cf0-448c-b43a-ef361f3807c3_1_g6jdnt.png"
              alt="A warm color grade of a mountain lake and cabin"
              draggable={false}
            />
          </ImageComparisonAfter>
          <ImageComparisonHandle aria-label="Compare original and color-graded scene" />
          <ImageComparisonBefore label="Before">
            <Image
              width={1200}
              height={750}
              src="https://res.cloudinary.com/dblq1ue8e/image/upload/v1793640360/ba12555a-5ceb-400b-9ac3-46de6d114428_1_afrd1f.png"
              alt="The same mountain lake scene before color grading"
              draggable={false}
            />
          </ImageComparisonBefore>
        </ImageComparisonViewport>
      </ImageComparison>
    </div>
  );
}

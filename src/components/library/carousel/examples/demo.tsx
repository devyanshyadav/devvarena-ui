'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/library/card';
import {
  Carousel,
  CarouselContent,
  CarouselIndicator,
  CarouselIndicatorGroup,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselViewport,
} from '@/components/library/carousel';

const highlights = [
  {
    title: 'Design tokens',
    description: 'Semantic surfaces and concentric radii adapt automatically to any theme.',
    tag: '01',
  },
  {
    title: 'Native scrolling',
    description: 'Touch swipes, trackpads, and scroll snap work natively without JS drag hacks.',
    tag: '02',
  },
  {
    title: 'Keyboard & ARIA',
    description: 'Arrow keys, tablist indicators, and inert off-screen slides work out of the box.',
    tag: '03',
  },
  {
    title: 'Zero-config loop',
    description:
      'Infinite wrapping repositions slides with CSS order while keeping DOM order intact.',
    tag: '04',
  },
];

export function CarouselDemo() {
  return (
    <Carousel aria-label="Library highlights" className="mx-auto max-w-md space-y-3">
      <div className="flex items-center gap-2">
        <CarouselPrevious />
        <CarouselViewport>
          <CarouselContent>
            {highlights.map((item) => (
              <CarouselItem key={item.tag}>
                <Card>
                  <CardHeader>
                    <CardTitle>{item.title}</CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <span className="font-mono text-xs text-muted-foreground">
                      Slide {item.tag} of 0{highlights.length}
                    </span>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
        </CarouselViewport>
        <CarouselNext />
      </div>

      <CarouselIndicatorGroup aria-label="Choose a highlight">
        {highlights.map((item, index) => (
          <CarouselIndicator key={item.tag} page={index + 1} aria-label={item.title} />
        ))}
      </CarouselIndicatorGroup>
    </Carousel>
  );
}

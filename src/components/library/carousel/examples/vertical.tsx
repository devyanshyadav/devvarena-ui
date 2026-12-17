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
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselViewport,
} from '@/components/library/carousel';

const milestones = [
  { quarter: 'Q1', title: 'Foundation', detail: 'Core primitives and semantic tokens shipped.' },
  { quarter: 'Q2', title: 'Composition', detail: 'Compound patterns and sliding highlights.' },
  {
    quarter: 'Q3',
    title: 'Accessibility',
    detail: 'Full keyboard, RTL, and reduced-motion audits.',
  },
];

export function CarouselVerticalDemo() {
  return (
    <Carousel
      aria-label="Roadmap milestones"
      orientation="vertical"
      className="mx-auto flex max-w-md items-center gap-3"
    >
      <CarouselViewport className="h-36 flex-1">
        <CarouselContent className="h-full">
          {milestones.map((item) => (
            <CarouselItem key={item.quarter} className="h-full">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>
                    {item.quarter} — {item.title}
                  </CardTitle>
                  <CardDescription>{item.detail}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0 text-xs text-muted-foreground">
                  Use up/down arrows or buttons to step.
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
      </CarouselViewport>

      <div className="flex flex-col gap-1.5">
        <CarouselPrevious />
        <CarouselNext />
      </div>
    </Carousel>
  );
}

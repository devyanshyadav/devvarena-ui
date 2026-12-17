'use client';

import { Card, CardContent } from '@/components/library/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselViewport,
} from '@/components/library/carousel';

const items = ['Analytics', 'Billing', 'Integrations', 'Security', 'Webhooks', 'Audit Logs'];

export function CarouselMultiSlideDemo() {
  return (
    <Carousel
      aria-label="Workspace modules"
      slidesPerPage={3}
      loop
      className="mx-auto max-w-lg space-y-3"
    >
      <CarouselViewport>
        <CarouselContent>
          {items.map((label, index) => (
            <CarouselItem key={label} className="basis-[calc((100%-1.5rem)/3)]">
              <Card className="h-full">
                <CardContent className="flex aspect-square flex-col items-center justify-center gap-1 p-4 text-center">
                  <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
                  <span className="text-sm font-medium text-foreground">{label}</span>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
      </CarouselViewport>

      <div className="flex items-center justify-end gap-2">
        <CarouselPrevious />
        <CarouselNext />
      </div>
    </Carousel>
  );
}

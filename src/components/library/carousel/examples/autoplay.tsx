'use client';

import { useState } from 'react';
import { Badge } from '@/components/library/badge';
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
  CarouselPlayToggle,
  CarouselPrevious,
  CarouselViewport,
} from '@/components/library/carousel';

const updates = [
  { title: 'Edge caching', note: 'Sub-20ms cold starts across 35 regions.' },
  { title: 'Live previews', note: 'Instant branch deployments for every pull request.' },
  { title: 'Audit trail', note: 'Immutable event logs with exportable snapshots.' },
];

export function CarouselAutoplayDemo() {
  const [page, setPage] = useState(1);

  return (
    <Carousel
      aria-label="Platform updates"
      interval={3500}
      loop
      page={page}
      onPageChange={(nextPage) => setPage(nextPage)}
      className="mx-auto max-w-md space-y-3"
    >
      <CarouselViewport>
        <CarouselContent>
          {updates.map((item, index) => (
            <CarouselItem key={item.title}>
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle>{item.title}</CardTitle>
                    <Badge status="info" size="xs">
                      {index + 1} / {updates.length}
                    </Badge>
                  </div>
                  <CardDescription>{item.note}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0 text-xs text-muted-foreground">
                  Hover or focus to pause rotation automatically.
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
      </CarouselViewport>

      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <CarouselPrevious />
          <CarouselPlayToggle />
          <CarouselNext />
        </div>
        <CarouselIndicatorGroup aria-label="Select update">
          {updates.map((item, index) => (
            <CarouselIndicator key={item.title} page={index + 1} aria-label={item.title} />
          ))}
        </CarouselIndicatorGroup>
      </div>
    </Carousel>
  );
}

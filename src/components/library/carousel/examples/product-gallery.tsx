'use client';

import { ZoomIn, ZoomOut } from 'lucide-react';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { Badge } from '@/components/library/badge';
import { Button } from '@/components/library/button';
import { Card, CardContent } from '@/components/library/card';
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
import { ValueTransition } from '@/hooks/use-value-transition';
import { cn } from '@/lib/utils';

const views = [
  {
    id: 'front',
    label: 'Studio Front',
    tag: 'New',
    src: 'https://res.cloudinary.com/dblq1ue8e/image/upload/f_auto,q_auto/v1797661163/devvarena-ui/carousel/headphones-front.jpg',
  },
  {
    id: 'side',
    label: 'Side Profile',
    tag: 'Matte',
    src: 'https://res.cloudinary.com/dblq1ue8e/image/upload/f_auto,q_auto/v1797661164/devvarena-ui/carousel/headphones-side.jpg',
  },
  {
    id: 'top',
    label: 'Overhead',
    tag: 'Balanced',
    src: 'https://res.cloudinary.com/dblq1ue8e/image/upload/f_auto,q_auto/v1797661165/devvarena-ui/carousel/headphones-top.jpg',
  },
  {
    id: 'earcup',
    label: 'Earcup Detail',
    tag: '40mm',
    src: 'https://res.cloudinary.com/dblq1ue8e/image/upload/f_auto,q_auto/v1797661154/devvarena-ui/carousel/headphones-earcup.jpg',
  },
  {
    id: 'headband',
    label: 'Headband Finish',
    tag: 'Knit',
    src: 'https://res.cloudinary.com/dblq1ue8e/image/upload/f_auto,q_auto/v1797661164/devvarena-ui/carousel/headphones-headband.jpg',
  },
];

export function CarouselProductGalleryDemo() {
  const [page, setPage] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const stripRef = useRef<HTMLDivElement>(null);

  const show = (nextPage: number) => {
    setPage(nextPage);
    setZoomed(false);
    stripRef.current
      ?.querySelectorAll('button')
      [nextPage - 1]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  };

  return (
    <div className="mx-auto w-full max-w-sm space-y-3.5">
      <Carousel
        aria-label="Studio headphones gallery"
        page={page}
        onPageChange={show}
        loop
        className="space-y-3"
      >
        <div className="group/gallery relative">
          <CarouselViewport>
            <CarouselContent>
              {views.map((view) => (
                <CarouselItem key={view.id}>
                  <Card className="max-w-none overflow-hidden p-0">
                    <CardContent
                      className={cn(
                        'relative aspect-square overflow-hidden p-0',
                        zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in',
                      )}
                      onClick={() => setZoomed((prev) => !prev)}
                      onPointerMove={(event) => {
                        if (!zoomed) return;
                        const rect = event.currentTarget.getBoundingClientRect();
                        const x = ((event.clientX - rect.left) / rect.width) * 100;
                        const y = ((event.clientY - rect.top) / rect.height) * 100;
                        setOrigin({ x, y });
                      }}
                      onPointerLeave={() => setOrigin({ x: 50, y: 50 })}
                    >
                      <Image
                        src={view.src}
                        alt={view.label}
                        fill
                        sizes="(max-width: 640px) 100vw, 448px"
                        style={{ transformOrigin: `${origin.x}% ${origin.y}%` }}
                        className={cn(
                          'object-cover transition-transform duration-300 ease-out motion-reduce:transition-none',
                          zoomed ? 'scale-175' : 'scale-100',
                        )}
                      />
                      <Badge
                        status="neutral"
                        variant="solid"
                        size="xs"
                        className="absolute top-3 start-3 z-10"
                      >
                        {view.tag}
                      </Badge>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
          </CarouselViewport>

          <div className="absolute top-3 end-3 z-10 flex items-center gap-1.5">
            <span className="rounded-md bg-background/80 px-2 py-1 font-mono text-xs text-foreground tabular-nums backdrop-blur-xs">
              <ValueTransition value={String(page).padStart(2, '0')} /> / 0{views.length}
            </span>
            <Button
              variant="secondary"
              size="icon-xs"
              aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
              aria-pressed={zoomed}
              onClick={() => setZoomed((prev) => !prev)}
            >
              {zoomed ? <ZoomOut aria-hidden="true" /> : <ZoomIn aria-hidden="true" />}
            </Button>
          </div>

          <CarouselPrevious className="absolute start-3 top-1/2 z-10 -translate-y-1/2 opacity-90 transition-opacity duration-200 group-hover/gallery:opacity-100" />
          <CarouselNext className="absolute end-3 top-1/2 z-10 -translate-y-1/2 opacity-90 transition-opacity duration-200 group-hover/gallery:opacity-100" />
        </div>

        <div className="flex items-center justify-between gap-2 px-1">
          <span className="text-xs font-medium text-foreground">
            <ValueTransition value={views[page - 1]?.label ?? ''} />
          </span>
          <CarouselIndicatorGroup aria-label="Choose product angle" className="mx-0">
            {views.map((view, index) => (
              <CarouselIndicator key={view.id} page={index + 1} aria-label={view.label} />
            ))}
          </CarouselIndicatorGroup>
        </div>
      </Carousel>

      <Carousel ref={stripRef} aria-label="Product thumbnails" dragFree slidesPerPage="auto">
        <CarouselViewport className="scroll-fade-x p-0.5">
          <CarouselContent className="gap-2">
            {views.map((view, index) => {
              const active = page === index + 1;
              return (
                <CarouselItem
                  key={view.id}
                  onClick={() => show(index + 1)}
                  data-selected={active ? '' : undefined}
                  className="basis-20"
                >
                  <Button
                    variant="outline"
                    size="icon-lg"
                    aria-label={`View ${view.label}`}
                    aria-pressed={active}
                    className="size-20 aspect-square overflow-hidden p-0"
                  >
                    <Image
                      src={view.src}
                      alt=""
                      aria-hidden="true"
                      width={80}
                      height={80}
                      className="size-full object-cover"
                    />
                  </Button>
                </CarouselItem>
              );
            })}
          </CarouselContent>
        </CarouselViewport>
      </Carousel>
    </div>
  );
}

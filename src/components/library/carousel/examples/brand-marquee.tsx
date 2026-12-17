'use client';

import { Pause, Play } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { Button } from '@/components/library/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselViewport,
} from '@/components/library/carousel';
import { cn } from '@/lib/utils';

const WIKI_BASE = 'https://upload.wikimedia.org/wikipedia/commons';

const BRANDS: readonly { name: string; path: string; mono?: boolean }[] = [
  { name: 'Apple', path: '/f/fa/Apple_logo_black.svg', mono: true },
  { name: 'Samsung', path: '/b/b4/Samsung_wordmark.svg' },
  { name: 'Google', path: '/2/2f/Google_2015_logo.svg' },
  { name: 'Microsoft', path: '/9/96/Microsoft_logo_(2012).svg' },
  { name: 'Sony', path: '/c/ca/Sony_logo.svg', mono: true },
  { name: 'NVIDIA', path: '/a/a4/NVIDIA_logo.svg' },
  { name: 'Intel', path: '/0/0e/Intel_logo_(2020%2C_light_blue).svg' },
  { name: 'Dell', path: '/a/ae/Dell_logo.svg' },
  { name: 'HP', path: '/a/ad/HP_logo_2012.svg' },
  { name: 'Lenovo', path: '/b/b8/Lenovo_logo_2015.svg' },
  { name: 'ASUS', path: '/2/2e/ASUS_Logo.svg', mono: true },
  { name: 'LG', path: '/9/92/LG_Electronics_Logo_(modern).svg' },
  { name: 'Xiaomi', path: '/a/ae/Xiaomi_logo_(2021-).svg' },
  { name: 'Logitech', path: '/1/17/Logitech_logo.svg', mono: true },
  { name: 'OnePlus', path: '/f/f8/OP_LU_Reg_1L_RGB_red_copy-01.svg' },
];

export function CarouselBrandMarqueeDemo() {
  const [playing, setPlaying] = useState(true);

  return (
    <Carousel
      aria-label="Trusted brands"
      drag={false}
      slidesPerPage="auto"
      className="mx-auto w-full max-w-3xl select-none space-y-3"
    >
      <style>{'@keyframes carousel-marquee{to{transform:translate3d(-50%,0,0)}}'}</style>

      <div className="flex items-center justify-between gap-2 px-1">
        <span className="text-xs font-medium text-muted-foreground">
          Trusted by hardware &amp; tech brands
        </span>
        <Button
          variant="ghost"
          size="icon-xs"
          aria-label={playing ? 'Pause marquee' : 'Play marquee'}
          onClick={() => setPlaying((p) => !p)}
        >
          {playing ? <Pause /> : <Play />}
        </Button>
      </div>

      <CarouselViewport className="[mask-image:linear-gradient(to_right,transparent,black_3rem,black_calc(100%-3rem),transparent)]">
        <CarouselContent
          className={cn(
            'w-max gap-0 will-change-transform motion-safe:animate-[carousel-marquee_32s_linear_infinite]',
            'group-hover/carousel:[animation-play-state:paused] group-focus-within/carousel:[animation-play-state:paused]',
            !playing && '[animation-play-state:paused]',
          )}
        >
          {[0, 1].map((copy) => {
            const isDuplicate = copy === 1;
            return (
              <div
                key={copy}
                aria-hidden={isDuplicate || undefined}
                className="flex shrink-0 items-center gap-3 pe-3"
              >
                {BRANDS.map((brand) => (
                  <CarouselItem key={brand.name} className="basis-32">
                    <div className="flex h-20 items-center justify-center rounded-lg bg-card px-4 py-2.5 transition-transform duration-200 hover:scale-105">
                      <Image
                        src={`${WIKI_BASE}${brand.path}`}
                        alt={isDuplicate ? '' : brand.name}
                        width={96}
                        height={28}
                        draggable={false}
                        unoptimized
                        className={cn(
                          'max-h-7 w-auto max-w-24 object-contain',
                          brand.mono && 'dark:invert',
                        )}
                      />
                    </div>
                  </CarouselItem>
                ))}
              </div>
            );
          })}
        </CarouselContent>
      </CarouselViewport>
    </Carousel>
  );
}

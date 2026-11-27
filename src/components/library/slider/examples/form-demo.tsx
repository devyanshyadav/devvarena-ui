'use client';

import { useId, useState } from 'react';
import { Button } from '@/components/library/button';
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from '@/components/library/slider';
import { ValueTransition } from '@/hooks/use-value-transition';

const initialRange = [250, 750];
const priceFormat: Intl.NumberFormatOptions = {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
};
const currency = new Intl.NumberFormat('en-US', priceFormat);

export function SliderFormDemo() {
  const formId = useId();
  const [range, setRange] = useState(initialRange);
  const [committed, setCommitted] = useState(initialRange);
  const [submitted, setSubmitted] = useState('Not submitted');

  return (
    <div className="grid w-full max-w-xl gap-5">
      <Slider
        form={formId}
        name="budget"
        aria-label="Project budget range"
        value={range}
        onValueChange={setRange}
        onValueCommit={setCommitted}
        min={0}
        max={1000}
        step={25}
        minStepsBetweenThumbs={4}
        format={priceFormat}
        locale="en-US"
      >
        <div className="flex min-w-0 items-center justify-between gap-3">
          <span className="min-w-0 break-words text-muted-foreground">Project budget</span>
          <SliderValue />
        </div>
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
            <SliderThumb index={0} aria-label="Minimum budget" />
            <SliderThumb index={1} aria-label="Maximum budget" />
          </SliderTrack>
        </SliderControl>
      </Slider>
      <form
        id={formId}
        className="flex flex-wrap items-center gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(new FormData(event.currentTarget).get('budget')?.toString() ?? '');
        }}
        onReset={() => {
          setRange(initialRange);
          setCommitted(initialRange);
          setSubmitted('Not submitted');
        }}
      >
        <Button type="submit" variant="outline" size="sm">
          Apply budget
        </Button>
        <Button type="reset" variant="ghost" size="sm">
          Reset
        </Button>
      </form>
      <div className="grid gap-1 text-sm text-muted-foreground" aria-live="polite">
        <p className="m-0">
          Last committed range:{' '}
          <ValueTransition
            value={`${currency.format(committed[0])} – ${currency.format(committed[1])}`}
          />
        </p>
        <p className="m-0">Submitted range: {submitted}</p>
      </div>
    </div>
  );
}

'use client';

import { useId, useState } from 'react';
import { Button } from '@/components/library/button';
import { Input } from '@/components/library/input';
import { Label, type LabelVariant } from '@/components/library/label';

import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/devvarena-ui';

const variants: LabelVariant[] = ['standard', 'floating', 'wave'];

function LabelVariantsDemo() {
  const id = useId();
  const [size, setSize] = useState<StandardControlSize>('md');

  return (
    <ExampleSizeLayout label="Label size" size={size} onSizeChange={setSize}>
      <form className="grid w-full max-w-xs justify-items-start gap-5">
        {variants.map((labelVariant) => (
          <div className="relative grid w-full min-w-0 gap-2" key={labelVariant}>
            <Label htmlFor={`${id}-${labelVariant}`} variant={labelVariant} size={size}>
              {labelVariant} name
            </Label>
            <Input id={`${id}-${labelVariant}`} name={labelVariant} size={size} />
          </div>
        ))}
        <Button type="reset" variant="secondary">
          Reset names
        </Button>
      </form>
    </ExampleSizeLayout>
  );
}

export { LabelVariantsDemo };

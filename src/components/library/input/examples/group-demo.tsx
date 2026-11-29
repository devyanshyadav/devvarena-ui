'use client';

import { useId, useState } from 'react';
import { Button } from '@/components/library/button';
import { createInputController, Input, InputClear, InputGroup } from '@/components/library/input';
import { Label } from '@/components/library/label';

export function InputGroupDemo() {
  const fieldId = useId();
  const [controller] = useState(createInputController);
  return (
    <div className="grid w-full max-w-md gap-5">
      <InputGroup>
        <div className="relative grid w-full min-w-0 gap-2">
          <Label htmlFor={`${fieldId}-1`}>{'Search projects'}</Label>
          <Input id={`${fieldId}-1`} type="search" defaultValue="Studio" />
        </div>
        <InputClear aria-label="Clear project search" />
      </InputGroup>
      <InputGroup>
        <span className="text-sm text-muted-foreground">https://</span>
        <Input aria-label="Website hostname" placeholder="studio" variant="outline" />
        <span className="text-sm text-muted-foreground">.example</span>
      </InputGroup>
      <div className="relative grid w-full min-w-0 gap-2">
        <Label htmlFor={`${fieldId}-2`}>{'Reference number'}</Label>
        <Input
          id={`${fieldId}-2`}
          inputMode="numeric"
          onValueChange={(value, details) => {
            if (!/^\d*$/.test(value)) details.cancel();
          }}
          description="Only digits are accepted."
        />
      </div>
      <div className="relative grid w-full min-w-0 gap-2">
        <Label htmlFor={`${fieldId}-3`}>{'Quick reply'}</Label>
        <Input id={`${fieldId}-3`} controller={controller} placeholder="Write a message" />
      </div>
      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" onClick={() => controller.setValue('On my way!')}>
          Quick reply
        </Button>
        <Button variant="outline" onClick={() => controller.clear()}>
          Clear reply
        </Button>
        <Button variant="ghost" onClick={() => controller.focus()}>
          Focus reply
        </Button>
      </div>
    </div>
  );
}

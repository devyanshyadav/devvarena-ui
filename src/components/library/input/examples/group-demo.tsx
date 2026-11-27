'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import { createInputController, Input, InputClear, InputGroup } from '@/components/library/input';

export function InputGroupDemo() {
  const [controller] = useState(createInputController);
  return (
    <div className="grid w-full max-w-md gap-5">
      <InputGroup>
        <Input label="Search projects" type="search" defaultValue="Studio" />
        <InputClear aria-label="Clear project search" />
      </InputGroup>
      <InputGroup>
        <span className="text-sm text-muted-foreground">https://</span>
        <Input aria-label="Website hostname" placeholder="studio" variant="outline" />
        <span className="text-sm text-muted-foreground">.example</span>
      </InputGroup>
      <Input
        label="Reference number"
        inputMode="numeric"
        onValueChange={(value, details) => {
          if (!/^\d*$/.test(value)) details.cancel();
        }}
        description="Only digits are accepted."
      />
      <Input label="Quick reply" controller={controller} placeholder="Write a message" />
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

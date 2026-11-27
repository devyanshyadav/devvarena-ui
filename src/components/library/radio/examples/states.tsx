'use client';

import { Button } from '@/components/library/button';
import { Radio, RadioGroup, RadioIndicator } from '@/components/library/radio';

function RadioStatesDemo() {
  return (
    <div className="grid gap-4">
      <RadioGroup
        aria-label="Inherited layout"
        defaultValue="compact"
        readOnly
        className="flex flex-wrap gap-2"
      >
        {['compact', 'comfortable'].map((layout) => (
          <Radio
            key={layout}
            value={layout}
            render={(props, state) => (
              <Button
                {...props}
                size="sm"
                variant={state.checked ? 'primary' : 'secondary'}
                className="capitalize"
              >
                <RadioIndicator animated={false} keepMounted />
                {layout}
              </Button>
            )}
          />
        ))}
      </RadioGroup>
    </div>
  );
}

export { RadioStatesDemo };

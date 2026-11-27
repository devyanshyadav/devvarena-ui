'use client';

import { Button } from '@/components/library/button';
import { Checkbox, CheckboxIndicator } from '@/components/library/checkbox';

function CheckboxRenderDemo() {
  return (
    <Checkbox
      defaultChecked
      render={(props, state) => (
        <Button {...props} variant={state.checked ? 'primary' : 'secondary'}>
          <CheckboxIndicator keepMounted />
          {state.checked ? 'Following project' : 'Follow project'}
        </Button>
      )}
    />
  );
}

export { CheckboxRenderDemo };

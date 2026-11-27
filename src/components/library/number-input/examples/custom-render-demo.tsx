'use client';

import { Button } from '@/components/library/button';
import { InputGroup, InputGroupItem } from '@/components/library/input-group';
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from '@/components/library/number-input';
import { PlusIcon } from '@/components/library/soft-icons';

function NumberInputCustomRenderDemo() {
  return (
    <NumberInput defaultValue={2} min={0} max={10} className="w-full max-w-52">
      <InputGroup className="w-full">
        <InputGroupItem>
          <NumberInputDecrement
            render={(props) => (
              <Button {...props} variant="secondary" size="icon">
                <span aria-hidden="true">−</span>
              </Button>
            )}
          />
        </InputGroupItem>
        <InputGroupItem grow>
          <NumberInputGroup buttonPosition="end">
            <NumberInputControl aria-label="Seats" />
          </NumberInputGroup>
        </InputGroupItem>
        <InputGroupItem>
          <NumberInputIncrement
            render={(props) => (
              <Button {...props} variant="secondary" size="icon">
                <PlusIcon aria-hidden="true" />
              </Button>
            )}
          />
        </InputGroupItem>
      </InputGroup>
    </NumberInput>
  );
}

export { NumberInputCustomRenderDemo };

'use client';

import { useId, useState } from 'react';
import { Badge } from '@/components/library/badge';
import { DvFileText } from '@/components/library/dv-icons';
import { Label } from '@/components/library/label';
import { Textarea } from '@/components/library/textarea';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/devvarena-ui';

function TextareaDemo() {
  const fieldId = useId();
  const [size, setSize] = useState<StandardControlSize>('md');
  const [value, setValue] = useState(
    'Shipped keyboard navigation fixes for Combobox and aligned Accordion panel insets.',
  );

  return (
    <ExampleSizeLayout label="Textarea size" size={size} onSizeChange={setSize}>
      <div className="grid w-full max-w-md gap-2">
        <div className="relative grid w-full min-w-0 gap-2">
          <Label htmlFor={`${fieldId}-1`}>{'Release notes'}</Label>
          <Textarea
            id={`${fieldId}-1`}
            size={size}
            icon={<DvFileText />}
            value={value}
            onValueChange={setValue}
            placeholder="Summarize what changed in this release…"
            description="Shown in the changelog and weekly customer digest."
          />
        </div>
        <div className="flex justify-end">
          <Badge variant="soft" size="xs">
            {value.length} chars
          </Badge>
        </div>
      </div>
    </ExampleSizeLayout>
  );
}

export { TextareaDemo };

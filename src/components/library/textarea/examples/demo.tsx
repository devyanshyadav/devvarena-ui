'use client';

import { useState } from 'react';
import { Badge } from '@/components/library/badge';
import { FileTextIcon } from '@/components/library/soft-icons';
import { Textarea } from '@/components/library/textarea';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/surface-inset';

function TextareaDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');
  const [value, setValue] = useState(
    'Shipped keyboard navigation fixes for Combobox and aligned Accordion panel insets.',
  );

  return (
    <ExampleSizeLayout label="Textarea size" size={size} onSizeChange={setSize}>
      <div className="grid w-full max-w-md gap-2">
        <Textarea
          size={size}
          label="Release notes"
          icon={<FileTextIcon />}
          value={value}
          onValueChange={setValue}
          placeholder="Summarize what changed in this release…"
          description="Shown in the changelog and weekly customer digest."
        />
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

'use client';

import { useEffect, useRef, useState } from 'react';

import {
  Clipboard,
  ClipboardIcon,
  ClipboardLabel,
  ClipboardTrigger,
} from '@/components/library/clipboard';
import { Input } from '@/components/library/input';
import { InputGroup, InputGroupItem } from '@/components/library/input-group';

function ClipboardDemo() {
  const [loading, setLoading] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <div className="grid w-full max-w-sm gap-3">
      <p className="text-sm font-medium">Install the component</p>
      <Clipboard
        value="npx shadcn@latest add button"
        resetAfter={3500}
        onCopySuccess={() => {
          setLoading(true);
          clearTimeout(timer.current);
          timer.current = setTimeout(() => setLoading(false), 1500);
        }}
        className="block w-full"
      >
        <InputGroup aria-label="Installation command">
          <InputGroupItem grow>
            <Input
              aria-label="Command to copy"
              value="npx shadcn@latest add button"
              readOnly
              className="font-mono"
            />
          </InputGroupItem>
          <InputGroupItem>
            <ClipboardTrigger loading={loading}>
              <ClipboardIcon />
              <ClipboardLabel
                idle={loading ? 'Copying…' : 'Copy'}
                copied={loading ? 'Copying…' : 'Copied'}
              />
            </ClipboardTrigger>
          </InputGroupItem>
        </InputGroup>
      </Clipboard>
      <p className="text-xs text-muted-foreground">
        This demo keeps the loader visible for 1.5 seconds before showing confirmation.
      </p>
    </div>
  );
}

export { ClipboardDemo };

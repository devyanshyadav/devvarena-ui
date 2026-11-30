'use client';

import { useState } from 'react';
import { Clipboard, ClipboardLabel, ClipboardTrigger } from '@/components/library/clipboard';
import { Input } from '@/components/library/input';
import { InputGroup, InputGroupItem } from '@/components/library/input-group';
import { Select, SelectContent, SelectTrigger, SelectValue } from '@/components/library/select';

const runners = ['bunx', 'npx', 'pnpm dlx', 'yarn dlx'];
const pkg = 'bevel-ui add input-group';

export function InputGroupInstallDemo() {
  const [runner, setRunner] = useState('bunx');
  const command = `${runner} ${pkg}`;

  return (
    <InputGroup size="sm" aria-label="Install command" className="w-full max-w-md">
      <InputGroupItem>
        <Select
          items={runners}
          value={runner}
          onValueChange={(value) => {
            if (value) {
              setRunner(value);
            }
          }}
        >
          <SelectTrigger aria-label="Package runner" className="w-26 font-mono">
            <SelectValue />
          </SelectTrigger>
          <SelectContent />
        </Select>
      </InputGroupItem>
      <InputGroupItem grow>
        <Input aria-label="CLI command" readOnly className="font-mono" value={pkg} />
      </InputGroupItem>
      <InputGroupItem>
        <Clipboard value={command}>
          <ClipboardTrigger variant="secondary">
            <ClipboardLabel />
          </ClipboardTrigger>
        </Clipboard>
      </InputGroupItem>
    </InputGroup>
  );
}

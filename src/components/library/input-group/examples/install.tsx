'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import { Input } from '@/components/library/input';
import { InputGroup, InputGroupItem } from '@/components/library/input-group';
import { Select, SelectContent, SelectTrigger, SelectValue } from '@/components/library/select';

const runners = ['bunx', 'npx', 'pnpm dlx', 'yarn dlx'];
const pkg = 'bevel-ui add input-group';

export function InputGroupInstallDemo() {
  const [runner, setRunner] = useState('bunx');
  const [copied, setCopied] = useState(false);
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
              setCopied(false);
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
        <Button
          type="button"
          variant="secondary"
          onClick={async () => {
            await navigator.clipboard.writeText(command);
            setCopied(true);
          }}
        >
          {copied ? 'Copied' : 'Copy'}
        </Button>
      </InputGroupItem>
    </InputGroup>
  );
}

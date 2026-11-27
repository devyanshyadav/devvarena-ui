'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import { Input } from '@/components/library/input';
import { InputGroup, InputGroupItem, InputGroupText } from '@/components/library/input-group';
import { Select, SelectContent, SelectTrigger, SelectValue } from '@/components/library/select';

const methods = ['GET', 'POST', 'PUT', 'DELETE'];

export function InputGroupDemo() {
  const [method, setMethod] = useState('GET');
  const [endpoint, setEndpoint] = useState('api.bevel.design/v1/users');
  const [status, setStatus] = useState('');

  return (
    <form
      className="w-full max-w-lg"
      onSubmit={(event) => {
        event.preventDefault();
        setStatus(`${method} https://${endpoint} → 200 OK`);
      }}
    >
      <InputGroup aria-label="API request">
        <InputGroupItem>
          <Select
            items={methods}
            value={method}
            onValueChange={(value) => {
              if (value) setMethod(value);
            }}
          >
            <SelectTrigger aria-label="HTTP method" className="w-24 font-mono">
              <SelectValue />
            </SelectTrigger>
            <SelectContent />
          </Select>
        </InputGroupItem>
        <InputGroupItem>
          <InputGroupText className="font-mono text-xs">https://</InputGroupText>
        </InputGroupItem>
        <InputGroupItem grow>
          <Input
            aria-label="Endpoint URL"
            className="font-mono"
            value={endpoint}
            onValueChange={setEndpoint}
          />
        </InputGroupItem>
        <InputGroupItem>
          <Button type="submit">Send</Button>
        </InputGroupItem>
      </InputGroup>
      {status && (
        <p role="status" className="mt-2 font-mono text-xs text-muted-foreground">
          {status}
        </p>
      )}
    </form>
  );
}

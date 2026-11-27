'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import { Input } from '@/components/library/input';
import { InputGroup, InputGroupItem } from '@/components/library/input-group';
import { Select, SelectContent, SelectTrigger, SelectValue } from '@/components/library/select';
import { Textarea } from '@/components/library/textarea';

const priorities = ['Low priority', 'Medium priority', 'High priority', 'Urgent'];

export function InputGroupOrientationDemo() {
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [priority, setPriority] = useState('Medium priority');
  const [created, setCreated] = useState('');

  return (
    <form
      className="w-full max-w-sm"
      onSubmit={(event) => {
        event.preventDefault();
        if (!title.trim()) return;
        setCreated(`Created “${title.trim()}” (${priority})`);
        setTitle('');
        setNotes('');
      }}
    >
      <InputGroup orientation="vertical" aria-label="Quick issue composer">
        <InputGroupItem>
          <Input
            aria-label="Issue title"
            placeholder="Issue title"
            value={title}
            onValueChange={setTitle}
            required
          />
        </InputGroupItem>
        <InputGroupItem>
          <Textarea
            aria-label="Description"
            placeholder="Add details or steps to reproduce…"
            rows={3}
            value={notes}
            onValueChange={setNotes}
          />
        </InputGroupItem>
        <InputGroupItem>
          <Select
            items={priorities}
            value={priority}
            onValueChange={(value) => {
              if (value) setPriority(value);
            }}
          >
            <SelectTrigger aria-label="Priority">
              <SelectValue />
            </SelectTrigger>
            <SelectContent />
          </Select>
        </InputGroupItem>
        <InputGroupItem>
          <Button type="submit" variant="secondary">
            Create issue
          </Button>
        </InputGroupItem>
      </InputGroup>
      {created && (
        <p role="status" className="mt-2 text-xs text-muted-foreground">
          {created}
        </p>
      )}
    </form>
  );
}

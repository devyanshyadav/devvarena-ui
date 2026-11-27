'use client';

import { useState } from 'react';
import { Badge } from '@/components/library/badge';
import { Button } from '@/components/library/button';
import { Separator } from '@/components/library/separator';
import { ArrowRightIcon, SparkleIcon } from '@/components/library/soft-icons';
import { createInputController, Textarea } from '@/components/library/textarea';

const quickPrompts = [
  'Summarize the latest deploy diff',
  'Draft a rollback checklist',
  'List breaking API changes',
];

function TextareaComposerDemo() {
  const [controller] = useState(() => createInputController());
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState<{ id: number; text: string }[]>([
    { id: 1, text: 'Canary 10% looks healthy — latency p95 is down 14ms.' },
  ]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [...prev, { id: (prev.at(-1)?.id ?? 0) + 1, text: trimmed }]);
    controller.clear();
  };

  return (
    <div className="grid w-full max-w-lg gap-3">
      <div className="grid gap-2 rounded-lg border border-border bg-card p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 text-xs font-medium text-foreground">
            <SparkleIcon aria-hidden="true" className="size-3.5 text-primary" />
            Release thread
          </span>
          <Badge variant="soft" size="xs">
            {messages.length} {messages.length === 1 ? 'note' : 'notes'}
          </Badge>
        </div>

        <div className="grid max-h-36 gap-1.5 overflow-y-auto [scrollbar-width:thin] [scrollbar-color:var(--border)_transparent]">
          {messages.map((msg) => (
            <p
              key={msg.id}
              className="rounded-md bg-muted/50 px-2.5 py-1.5 text-xs leading-relaxed text-foreground"
            >
              {msg.text}
            </p>
          ))}
        </div>

        <Separator />

        <div className="flex flex-wrap gap-1.5">
          {quickPrompts.map((prompt) => (
            <Button
              key={prompt}
              size="xs"
              variant="ghost"
              onClick={() => {
                controller.setValue(prompt);
                controller.focus();
              }}
            >
              {prompt}
            </Button>
          ))}
        </div>

        <Textarea
          size="sm"
          variant="outline"
          rows={1}
          autoResize
          controller={controller}
          value={draft}
          onValueChange={setDraft}
          submitShortcut="mod+enter"
          onSubmit={(value) => send(value)}
          placeholder="Add a note… (⌘/Ctrl + Enter to send)"
          aria-label="Release thread message"
          className="max-h-36"
        />

        <div className="flex items-center justify-between gap-2">
          <span className="text-xs text-muted-foreground">
            Enter adds a line · ⌘/Ctrl + Enter sends
          </span>
          <Button
            size="xs"
            variant="primary"
            disabled={draft.trim().length === 0}
            onClick={() => send(draft)}
          >
            Send
            <ArrowRightIcon aria-hidden="true" className="size-3.5 rtl:rotate-180" />
          </Button>
        </div>
      </div>
    </div>
  );
}

export { TextareaComposerDemo };

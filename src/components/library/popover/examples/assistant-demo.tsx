'use client';

import { useState } from 'react';
import {
  DvCaretRight,
  DvChecklist,
  DvRoute,
  DvSparkle,
  DvSummary,
} from '@/components/library/dv-icons';
import {
  Popover,
  PopoverAction,
  PopoverBody,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverList,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/library/popover';

const suggestions = [
  {
    title: 'Summarize the role',
    icon: DvSummary,
    answer: 'This role focuses on product craft, collaboration, and building reusable interfaces.',
  },
  {
    title: 'What should I prepare?',
    icon: DvChecklist,
    answer:
      'Bring two projects that explain your decisions, the constraints, and what you learned.',
  },
  {
    title: 'Explore the next step',
    icon: DvRoute,
    answer:
      'Read the full role description, then tailor your portfolio to the work that interests you.',
  },
];

function PopoverAssistantDemo() {
  const [answer, setAnswer] = useState('');
  return (
    <Popover>
      <PopoverTrigger aria-label="Open role insights">
        <DvSparkle aria-hidden="true" className="size-5" />
      </PopoverTrigger>
      <PopoverContent side="top" align="end">
        <PopoverHeader>
          <PopoverTitle className="flex items-center gap-2">
            <DvSparkle aria-hidden="true" className="size-4 text-primary" /> A little perspective
          </PopoverTitle>
          <PopoverClose aria-label="Close role insights" />
          <PopoverDescription>
            Find a useful starting point for your next application.
          </PopoverDescription>
        </PopoverHeader>
        <PopoverBody className="space-y-3">
          <PopoverList>
            {suggestions.map((suggestion) => (
              <PopoverAction key={suggestion.title} onClick={() => setAnswer(suggestion.answer)}>
                <suggestion.icon aria-hidden="true" className="size-4 text-muted-foreground" />
                <span className="flex-1">{suggestion.title}</span>
                <DvCaretRight
                  aria-hidden="true"
                  className="size-3.5 text-muted-foreground rtl:rotate-180"
                />
              </PopoverAction>
            ))}
          </PopoverList>
          <p
            role="status"
            className="rounded-[var(--radius)] bg-muted/50 p-3 text-xs leading-relaxed text-muted-foreground"
          >
            {answer || 'Select a prompt. These are local example responses, without an AI service.'}
          </p>
        </PopoverBody>
      </PopoverContent>
    </Popover>
  );
}

export { PopoverAssistantDemo };

'use client';

import { useMemo, useState } from 'react';
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/components/library/accordion';
import { Badge } from '@/components/library/badge';
import { Input } from '@/components/library/input';
import { SearchIcon } from '@/components/library/soft-icons';

const articles = [
  {
    value: 'sso',
    question: 'How do I enable SAML single sign-on?',
    answer:
      'Open Organization Settings → Security and upload your identity provider metadata XML. Enforced SSO requires an Enterprise plan.',
  },
  {
    value: 'tokens',
    question: 'How long do personal API tokens stay valid?',
    answer:
      'Personal tokens default to 90 days and can be rotated or scoped to read-only permissions from your developer settings.',
  },
  {
    value: 'exports',
    question: 'Can we export audit logs to our SIEM?',
    answer:
      'Yes. Stream JSON audit logs in real time to Datadog, Splunk, or S3, or download a 12-month CSV archive anytime.',
  },
  {
    value: 'billing',
    question: 'When are seat additions prorated on invoices?',
    answer:
      'New seats are prorated to the day and billed on your next monthly cycle. Removing a seat applies credit automatically.',
  },
] as const;

function highlightMatch(text: string, query: string) {
  const trimmed = query.trim();
  if (!trimmed) return text;
  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  let offset = 0;
  return parts.map((part) => {
    const key = `${offset}-${part}`;
    offset += part.length;
    return part.toLowerCase() === trimmed.toLowerCase() ? (
      <mark key={key} className="rounded-xs bg-primary/15 px-0.5 text-foreground">
        {part}
      </mark>
    ) : (
      part
    );
  });
}

function AccordionFaqSearchDemo() {
  const [query, setQuery] = useState('');
  const [manualValue, setManualValue] = useState<string[]>(['sso']);

  const trimmed = query.trim().toLowerCase();
  const matches = useMemo(
    () =>
      trimmed
        ? articles.filter(
            (item) =>
              item.question.toLowerCase().includes(trimmed) ||
              item.answer.toLowerCase().includes(trimmed),
          )
        : articles,
    [trimmed],
  );

  const openValues = trimmed ? matches.map((item) => item.value) : manualValue;

  return (
    <div className="grid w-full max-w-lg gap-3">
      <div className="flex items-center gap-2">
        <Input
          size="sm"
          icon={<SearchIcon />}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search help articles (try “SSO” or “audit”)…"
          aria-label="Search help articles"
          containerProps={{ className: 'flex-1' }}
        />
        <Badge variant="soft" size="sm" className="shrink-0">
          {matches.length} {matches.length === 1 ? 'match' : 'matches'}
        </Badge>
      </div>

      {matches.length === 0 ? (
        <p className="rounded-lg border border-dashed border-border px-4 py-6 text-center text-sm text-muted-foreground">
          No articles match “{query.trim()}”.
        </p>
      ) : (
        <Accordion
          aria-label="Help center articles"
          variant="outline"
          multiple
          hiddenUntilFound
          value={openValues}
          onValueChange={(next) => {
            if (!trimmed) setManualValue(next);
          }}
        >
          {matches.map((item) => (
            <AccordionItem key={item.value} value={item.value}>
              <AccordionHeader>
                <AccordionTrigger>{highlightMatch(item.question, query)}</AccordionTrigger>
              </AccordionHeader>
              <AccordionPanel>{highlightMatch(item.answer, query)}</AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>
      )}
    </div>
  );
}

export { AccordionFaqSearchDemo };

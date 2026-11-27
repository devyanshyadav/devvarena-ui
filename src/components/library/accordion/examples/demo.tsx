'use client';

import { useState } from 'react';
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/components/library/accordion';
import { ClockIcon, GlobeIcon, PackageIcon } from '@/components/library/soft-icons';
import { ExampleSizeLayout } from '@/components/preview/example-size-picker';
import type { StandardControlSize } from '@/lib/surface-inset';

const faqs = [
  {
    value: 'delivery',
    icon: PackageIcon,
    question: 'When will my order arrive?',
    answer:
      'Standard orders ship within 24 hours and arrive in 3–5 business days. Express orders placed before 2 PM ship the same day.',
  },
  {
    value: 'returns',
    icon: ClockIcon,
    question: 'How do returns and exchanges work?',
    answer:
      'Start a prepaid return from your order history within 30 days of delivery. Refunds reach your original payment method in 3–5 business days.',
  },
  {
    value: 'international',
    icon: GlobeIcon,
    question: 'Do you ship internationally?',
    answer:
      'Yes — we ship to 45+ countries with duties and taxes calculated upfront at checkout so there are no surprise customs fees.',
  },
] as const;

function AccordionDemo() {
  const [size, setSize] = useState<StandardControlSize>('md');

  return (
    <ExampleSizeLayout label="Accordion size" size={size} onSizeChange={setSize}>
      <Accordion
        aria-label="Shipping and returns"
        size={size}
        variant="outline"
        defaultValue={['delivery']}
        className="max-w-lg"
      >
        {faqs.map(({ value, icon: Icon, question, answer }) => (
          <AccordionItem key={value} value={value}>
            <AccordionHeader>
              <AccordionTrigger leadingIcon={<Icon />}>{question}</AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel>{answer}</AccordionPanel>
          </AccordionItem>
        ))}
      </Accordion>
    </ExampleSizeLayout>
  );
}

export { AccordionDemo };

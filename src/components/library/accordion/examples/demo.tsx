'use client';

import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/components/library/accordion';
import { DvClock, DvGlobe, DvPackage } from '@/components/library/dv-icons';

const faqs = [
  {
    value: 'delivery',
    icon: DvPackage,
    question: 'When will my order arrive?',
    answer:
      'Standard orders ship within 24 hours and arrive in 3–5 business days. Express orders placed before 2 PM ship the same day.',
  },
  {
    value: 'returns',
    icon: DvClock,
    question: 'How do returns and exchanges work?',
    answer:
      'Start a prepaid return from your order history within 30 days of delivery. Refunds reach your original payment method in 3–5 business days.',
  },
  {
    value: 'international',
    icon: DvGlobe,
    question: 'Do you ship internationally?',
    answer:
      'Yes — we ship to 45+ countries with duties and taxes calculated upfront at checkout so there are no surprise customs fees.',
  },
] as const;

function AccordionDemo() {
  return (
    <Accordion
      aria-label="Shipping and returns"
      variant="outline"
      defaultValue={['delivery']}
      className="max-w-lg"
    >
      {faqs.map(({ value, icon: Icon, question, answer }) => (
        <AccordionItem key={value} value={value}>
          <AccordionHeader>
            <AccordionTrigger>
              <span className="flex items-center gap-3">
                <Icon className="size-4 shrink-0 text-muted-foreground" />
                <span>{question}</span>
              </span>
            </AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>{answer}</AccordionPanel>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export { AccordionDemo };

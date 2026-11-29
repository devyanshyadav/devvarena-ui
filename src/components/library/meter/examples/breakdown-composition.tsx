'use client';

import { Wallet } from 'lucide-react';
import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardHeaderText,
  CardTitle,
} from '@/components/library/card';
import {
  Meter,
  MeterBreakdown,
  MeterLabel,
  MeterSegment,
  MeterTrack,
  MeterValue,
} from '@/components/library/meter';
import {
  createTooltipController,
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipTrigger,
} from '@/components/library/tooltip';
import { focusRing } from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

const budget = 10000;
const expenses = [
  { name: 'Design', amount: 1800, color: 'bg-chart-1' },
  { name: 'Engineering', amount: 3200, color: 'bg-chart-2' },
  { name: 'Infrastructure', amount: 900, color: 'bg-chart-3' },
  { name: 'Research', amount: 600, color: 'bg-chart-4' },
];
const spent = expenses.reduce((sum, expense) => sum + expense.amount, 0);
const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

type Expense = (typeof expenses)[number];

function MeterBreakdownCompositionDemo() {
  const [controller] = useState(() => createTooltipController<Expense>());
  return (
    <Card aria-label="Project budget breakdown" className="max-w-md">
      <CardHeader>
        <Wallet aria-hidden="true" className="size-5 shrink-0" />
        <CardHeaderText>
          <CardTitle>Website launch</CardTitle>
          <CardDescription>September spending · 4 categories</CardDescription>
        </CardHeaderText>
      </CardHeader>
      <CardContent>
        <Meter
          value={spent}
          max={budget}
          aria-label="Website launch budget"
          getValueLabel={(value) =>
            `${currency.format(value)} spent of ${currency.format(budget)} budget`
          }
          className="gap-y-5"
        >
          <MeterLabel className="flex items-center gap-3 text-base">Budget spent</MeterLabel>
          <MeterValue />
          <div className="col-span-full">
            <p className="flex flex-wrap items-baseline gap-2">
              <span className="text-3xl font-semibold tracking-tight">
                {currency.format(spent)}
              </span>
              <span className="text-sm text-muted-foreground">
                of {currency.format(budget)} budget
              </span>
            </p>
          </div>
          <MeterTrack className="h-3 overflow-visible">
            <MeterBreakdown>
              {expenses.map((expense) => (
                <TooltipTrigger
                  key={expense.name}
                  controller={controller}
                  payload={expense}
                  render={<MeterSegment value={expense.amount} className={expense.color} />}
                  aria-label={`${expense.name}: ${currency.format(expense.amount)}`}
                  tabIndex={0}
                  className={cn(
                    focusRing,
                    'cursor-default after:absolute after:inset-x-0 after:-inset-y-2',
                  )}
                />
              ))}
            </MeterBreakdown>
          </MeterTrack>
        </Meter>
        <dl className="mt-5 grid grid-cols-1 gap-x-6 gap-y-3 min-[360px]:grid-cols-2">
          {expenses.map((expense) => (
            <div key={expense.name} className="flex min-w-0 items-center justify-between gap-2">
              <dt className="flex min-w-0 items-center gap-2 text-xs text-muted-foreground">
                <span
                  aria-hidden="true"
                  className={cn('size-2 shrink-0 rounded-full', expense.color)}
                />
                {expense.name}
              </dt>
              <dd className="text-xs tabular-nums">{currency.format(expense.amount)}</dd>
            </div>
          ))}
        </dl>
      </CardContent>
      <Tooltip controller={controller} delay={150} closeDelay={100}>
        <TooltipContent<Expense>>
          {({ payload }) =>
            payload && (
              <>
                <span>
                  {payload.name}: {currency.format(payload.amount)}
                </span>
                <TooltipArrow />
              </>
            )
          }
        </TooltipContent>
      </Tooltip>
      <CardFooter>
        <p className="text-sm leading-relaxed text-muted-foreground">
          <span className="font-medium text-foreground">
            {currency.format(budget - spent)} remaining.
          </span>{' '}
          Your project is within budget.
        </p>
      </CardFooter>
    </Card>
  );
}

export { MeterBreakdownCompositionDemo };

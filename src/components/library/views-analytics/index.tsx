'use client';

import { useId, useState } from 'react';
import { ReferenceLine } from 'recharts';
import { Area, AreaChart } from '@/components/library/area-chart';
import { Badge } from '@/components/library/badge';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardHeaderText,
  CardTitle,
} from '@/components/library/card';
import { type ChartConfig, ChartContainer, ChartTooltip } from '@/components/library/chart';
import { Toggle, ToggleGroup } from '@/components/library/toggle';
import { cn } from '@/lib/utils';

const periods = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
] as const;

type ViewsPeriod = (typeof periods)[number]['value'];
type ViewsAnalyticsProps = {
  data: Record<
    ViewsPeriod,
    {
      points: readonly { label: string; views: number }[];
      previousTotal: number;
    }
  >;
  defaultPeriod?: ViewsPeriod;
  className?: string;
};

const chartConfig = { views: { label: 'Views' } } satisfies ChartConfig;
const totalFormatter = new Intl.NumberFormat('en', {
  notation: 'compact',
  maximumFractionDigits: 1,
});
const changeFormatter = new Intl.NumberFormat('en', {
  style: 'percent',
  maximumFractionDigits: 1,
  signDisplay: 'exceptZero',
});

function ViewsAnalytics({ data, defaultPeriod = 'day', className }: ViewsAnalyticsProps) {
  const headingId = useId();
  const [period, setPeriod] = useState(defaultPeriod);
  const { points, previousTotal } = data[period];
  const total = points.reduce((sum, point) => sum + point.views, 0);
  const average = points.length ? total / points.length : null;
  const change =
    points.length && previousTotal > 0 ? (total - previousTotal) / previousTotal : null;

  return (
    <Card aria-labelledby={headingId} className={cn('max-w-2xl', className)}>
      <CardHeader className="flex-wrap">
        <CardHeaderText className="min-w-fit gap-2">
          <CardTitle as="h2" id={headingId} className="text-sm ">
            Views
          </CardTitle>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1" role="status">
            <span className="text-3xl font-medium tracking-tight tabular-nums">
              {points.length ? totalFormatter.format(total) : '—'}
            </span>
            {change !== null && (
              <div className="flex flex-col items-start gap-0.5">
                <Badge
                  size="xs"
                  status={change > 0 ? 'success' : change < 0 ? 'error' : 'neutral'}
                  icon={null}
                >
                  {changeFormatter.format(change)}
                </Badge>
                <span className="text-xs text-muted-foreground">vs. previous {period}</span>
              </div>
            )}
          </div>
        </CardHeaderText>
        <ToggleGroup
          aria-label="Views time range"
          size="sm"
          value={[period]}
          deselectable={false}
          onValueChange={([next]) => {
            if (next) setPeriod(next);
          }}
        >
          {periods.map(({ value, label }) => (
            <Toggle key={value} value={value}>
              {label}
            </Toggle>
          ))}
        </ToggleGroup>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-44 sm:h-52">
          <AreaChart
            data={points}
            categoryKey="label"
            label={`Views by ${period}`}
            margin={{ top: 12, right: 0, bottom: 0, left: 2 }}
            xAxisProps={{ minTickGap: 20 }}
            yAxisProps={{
              orientation: 'right',
              tickFormatter: totalFormatter.format,
              tickCount: 4,
            }}
          >
            <ChartTooltip />
            {average !== null && (
              <ReferenceLine y={average} stroke="var(--chart-3)" strokeDasharray="4 4" />
            )}
            <Area dataKey="views" />
          </AreaChart>
        </ChartContainer>
      </CardContent>
      {average !== null && (
        <CardFooter className="py-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="w-4 border-t border-dashed border-chart-3" />
            Average per interval
            <span className="font-medium text-foreground tabular-nums">
              {totalFormatter.format(average)}
            </span>
          </span>
        </CardFooter>
      )}
    </Card>
  );
}

export { ViewsAnalytics, type ViewsAnalyticsProps, type ViewsPeriod };

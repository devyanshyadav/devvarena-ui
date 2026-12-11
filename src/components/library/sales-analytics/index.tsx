'use client';

import { Area, AreaChart } from '@/components/library/area-chart';
import { Badge } from '@/components/library/badge';
import {
  Card,
  CardContent,
  CardHeader,
  CardHeaderText,
  CardTitle,
} from '@/components/library/card';
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from '@/components/library/chart';
import { cn } from '@/lib/utils';

type MetricRow = { label: string; value: number; change: number };
type SeriesPoint = { time: string;[key: string]: string | number };
type AnalyticsMetric = {
  title: string;
  value: number;
  format: 'currency' | 'percent';
  change: number;
  rows: readonly MetricRow[];
  data: readonly SeriesPoint[];
  series: readonly { key: string; label: string }[];
};
type SalesAnalyticsProps = {
  metrics: readonly [AnalyticsMetric, AnalyticsMetric];
  className?: string;
};

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const percent = new Intl.NumberFormat('en-US', { style: 'percent', maximumFractionDigits: 1 });

function SalesAnalytics({ metrics, className }: SalesAnalyticsProps) {
  return (
    <div className={cn('grid min-w-0 gap-4 md:grid-cols-2', className)}>
      {metrics.map((metric, index) => {
        const headingId = `sales-analytics-${index}`;
        const valueFormat = metric.format === 'currency' ? currency.format : percent.format;
        const chartConfig = Object.fromEntries(
          metric.series.map(({ key, label }) => [key, { label }]),
        ) satisfies ChartConfig;

        return (
          <Card key={metric.title} aria-labelledby={headingId} className="min-w-0 aspect-square">
            <CardHeader className="flex-wrap bg-accent/50 rounded-lg">
              <CardHeaderText className="gap-3">
                <CardTitle as="h3" id={headingId} className="text-base font-medium">
                  {metric.title}
                </CardTitle>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-3xl font-medium tabular-nums">
                    {valueFormat(metric.value)}
                  </span>
                  <Badge size="sm" status={metric.change >= 0 ? 'success' : 'error'}>
                    {percent.format(metric.change)}
                  </Badge>
                </div>
                <ul className="grid gap-2 text-sm">
                  {metric.rows.map((row) => (
                    <li key={row.label} className="flex items-center justify-between gap-3">
                      <span className="text-muted-foreground">{row.label}</span>
                      <span className="flex items-center gap-3 tabular-nums">
                        <span>{valueFormat(row.value)}</span>
                        <span className={row.change >= 0 ? 'text-success' : 'text-destructive'}>
                          {percent.format(row.change)}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </CardHeaderText>
            </CardHeader>
            <CardContent className="grid gap-3 ">
              <ChartContainer config={chartConfig} className="h-40">
                <AreaChart data={metric.data} categoryKey="time" label={metric.title} showGrid>
                  <ChartTooltip />
                  {metric.series.map(({ key }) => (
                    <Area key={key} dataKey={key} />
                  ))}
                </AreaChart>
              </ChartContainer>
              <ChartLegend />
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

export { SalesAnalytics, type SalesAnalyticsProps };

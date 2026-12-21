'use client';

import { Activity, Flame, type LucideIcon, Moon, Route } from 'lucide-react';
import { type ComponentProps, type CSSProperties, type ReactNode, useMemo } from 'react';
import { Area, AreaChart } from '@/components/library/area-chart';
import { Badge } from '@/components/library/badge';
import { Bar, BarChart } from '@/components/library/bar-chart';
import { type ChartConfig, ChartContainer, ChartTooltip } from '@/components/library/chart';
import { IconTile } from '@/components/library/icon-tile';
import { Pie, PieCenterLabel, PieChart } from '@/components/library/pie-chart';
import { RadialBar, RadialChart, RadialTooltip } from '@/components/library/radial-chart';
import { Separator } from '@/components/library/separator';
import { ValueTransition } from '@/hooks/use-value-transition';
import { surfacePadding, surfaceRegionInset } from '@/lib/devvarena-ui';
import { cn } from '@/lib/utils';

type WellnessDashboardProps = Omit<ComponentProps<'section'>, 'children'> & {
  walking: { distance: number; goal: number; steps: number };
  sleep: { goal: number; history: readonly { day: string; hours: number }[] };
  weight: { history: readonly { day: string; kilograms: number }[] };
  calories: {
    total: number;
    goal: number;
    carbohydrates: number;
    protein: number;
    fat: number;
  };
};

const numberFormatter = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 });
const formatNumber = numberFormatter.format;

const walkingConfig = {
  value: { label: 'Distance', color: 'var(--chart-2)' },
} satisfies ChartConfig;
const sleepConfig = { hours: { label: 'Sleep', color: 'var(--chart-4)' } } satisfies ChartConfig;
const weightConfig = {
  kilograms: { label: 'Weight', color: 'var(--chart-1)' },
} satisfies ChartConfig;
const caloriesConfig = {
  logged: { label: 'Logged', color: 'var(--chart-3)' },
  remaining: { label: 'Remaining', color: 'var(--muted)' },
} satisfies ChartConfig;

const macros = [
  { key: 'carbohydrates', label: 'Carbs' },
  { key: 'protein', label: 'Protein' },
  { key: 'fat', label: 'Fat' },
] as const;

function formatSleep(hours: number) {
  const minutes = Math.round(hours * 60);
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
}

function MetricSection({
  title,
  icon: Icon,
  accent,
  summary,
  footer,
  children,
}: {
  title: string;
  icon: LucideIcon;
  accent: string;
  summary?: string;
  footer: { label: string; value?: string };
  children: ReactNode;
}) {
  return (
    <article
      className={cn(surfaceRegionInset, 'group/panel relative flex min-w-0 flex-col gap-3')}
      style={{
        backgroundImage: [
          `radial-gradient(ellipse 54% 65% at 16% 18%, color-mix(in oklch, ${accent} 10%, transparent), transparent)`,
          `radial-gradient(ellipse 44% 58% at 28% 68%, color-mix(in oklch, ${accent} 5%, transparent), transparent)`,
        ].join(', '),
      }}
    >
      <Separator className="absolute inset-x-0 top-0 group-first/panel:hidden @min-[34rem]:hidden" />
      <header className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <IconTile
            variant="primary"
            size="sm"
            className="[--primary:color-mix(in_oklch,var(--metric-color)_72%,var(--card))] [--primary-foreground:color-mix(in_oklch,var(--metric-color)_18%,var(--foreground))] dark:[--primary:color-mix(in_oklch,var(--metric-color)_62%,var(--foreground))] dark:[--primary-foreground:var(--background)]"
            style={{ '--metric-color': accent } as CSSProperties}
          >
            <Icon />
          </IconTile>
          <h3 className="m-0 text-base font-semibold tracking-tight">{title}</h3>
        </div>
        {summary && (
          <span className="shrink-0 text-end font-medium text-base tabular-nums">{summary}</span>
        )}
      </header>
      <div className="flex flex-1 flex-col justify-center">{children}</div>
      <footer className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-xs text-muted-foreground">
        <span>{footer.label}</span>
        {footer.value && (
          <Badge size="xs" className="tabular-nums">
            {footer.value}
          </Badge>
        )}
      </footer>
    </article>
  );
}

function GoalGauge({
  label,
  value,
  goal,
  unit,
  config,
}: {
  label: string;
  value: number;
  goal: number;
  unit: string;
  config: ChartConfig;
}) {
  return (
    <ChartContainer
      config={config}
      formatValue={(amount) => `${formatNumber(amount)} ${unit}`}
      className="h-44"
    >
      <RadialChart
        data={[{ metric: label, value }]}
        categoryKey="metric"
        label={`${label}: ${formatNumber(value)} of ${formatNumber(goal)} ${unit}`}
        angleAxisProps={{ domain: [0, Math.max(1, goal, value)] }}
        startAngle={220}
        endAngle={-40}
        cy="52%"
        innerRadius="52%"
        outerRadius="93%"
      >
        <RadialTooltip />
        <RadialBar dataKey="value" />
      </RadialChart>
      <div className="pointer-events-none absolute inset-x-0 top-[52%] -translate-y-1/2 text-center">
        <span className="font-medium text-3xl leading-none tracking-tighter">
          <ValueTransition value={formatNumber(value)} animateOnMount />
        </span>
        <span className="ms-1 text-xs text-muted-foreground">{unit}</span>
      </div>
    </ChartContainer>
  );
}

function WellnessDashboard({
  walking,
  sleep,
  weight,
  calories,
  className,
  ...props
}: WellnessDashboardProps) {
  const latestSleep = sleep.history.at(-1);
  const latestWeight = weight.history.at(-1);
  const sleepMax = useMemo(
    () => sleep.history.reduce((max, day) => Math.max(max, day.hours), Math.max(1, sleep.goal)),
    [sleep.history, sleep.goal],
  );
  const caloriesRemaining = calories.goal - calories.total;
  const calorieSlices = useMemo(
    () =>
      [
        { metric: 'logged', kcal: calories.total },
        { metric: 'remaining', kcal: caloriesRemaining },
      ].filter(({ kcal }) => kcal > 0),
    [calories.total, caloriesRemaining],
  );

  return (
    <section
      aria-label="Wellness dashboard"
      {...props}
      className={cn('@container w-full min-w-0', className)}
    >
      <div
        className={cn(
          surfacePadding,
          'relative isolate grid min-w-0 rounded-lg border border-border bg-card p-0 text-card-foreground [--separator-color:color-mix(in_oklch,var(--border)_55%,transparent)] @min-[34rem]:auto-rows-fr @min-[34rem]:grid-cols-2',
        )}
      >
        <MetricSection
          title="Walking"
          icon={Route}
          accent={walkingConfig.value.color}
          summary={`${formatNumber(walking.goal)} km`}
          footer={{
            label: 'Distance goal',
            value:
              walking.goal > 0 ? `${formatNumber((walking.distance / walking.goal) * 100)}%` : '—',
          }}
        >
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] items-center gap-2">
            <p className="m-0 grid gap-0.5 text-xs text-muted-foreground">
              <span className="font-medium text-2xl text-foreground tracking-tight tabular-nums">
                {formatNumber(walking.steps)}
              </span>
              Steps today
            </p>
            <GoalGauge
              label="Distance walked"
              value={walking.distance}
              goal={walking.goal}
              unit="km"
              config={walkingConfig}
            />
          </div>
        </MetricSection>

        <MetricSection
          title="Sleep"
          icon={Moon}
          accent={sleepConfig.hours.color}
          summary={latestSleep ? formatSleep(latestSleep.hours) : '—'}
          footer={{ label: 'Nightly goal', value: formatSleep(sleep.goal) }}
        >
          <ChartContainer
            config={sleepConfig}
            formatValue={formatSleep}
            hasData={sleep.history.length > 0}
            className="h-44"
          >
            <BarChart
              data={sleep.history}
              categoryKey="day"
              label="Sleep duration by day"
              yAxisProps={{
                domain: [0, sleepMax + 0.5],
                ticks: [sleep.goal],
                tick: false,
                width: 0,
              }}
            >
              <ChartTooltip />
              <Bar dataKey="hours" />
            </BarChart>
          </ChartContainer>
        </MetricSection>

        <MetricSection
          title="Weight"
          icon={Activity}
          accent={weightConfig.kilograms.color}
          footer={
            latestWeight
              ? { label: 'Latest entry', value: latestWeight.day }
              : { label: 'No entries yet' }
          }
        >
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] items-center gap-2">
            <p className="m-0 grid gap-0.5 text-xs text-muted-foreground">
              <span className="font-medium text-4xl text-foreground leading-none tracking-tighter tabular-nums @min-[42rem]:text-5xl">
                {latestWeight ? (
                  <ValueTransition value={formatNumber(latestWeight.kilograms)} animateOnMount />
                ) : (
                  '—'
                )}
              </span>
              kg
            </p>
            <ChartContainer
              config={weightConfig}
              formatValue={(amount) => `${formatNumber(amount)} kg`}
              hasData={weight.history.length > 0}
              className="h-44"
            >
              <AreaChart
                data={weight.history}
                categoryKey="day"
                label="Weight trend by day"
                xAxisProps={{ hide: true }}
                yAxisProps={{ hide: true, domain: ['dataMin - 1', 'dataMax + 1'] }}
              >
                <ChartTooltip />
                <Area dataKey="kilograms" baseValue="dataMin" dot={weight.history.length === 1} />
              </AreaChart>
            </ChartContainer>
          </div>
        </MetricSection>

        <MetricSection
          title="Calories"
          icon={Flame}
          accent={caloriesConfig.logged.color}
          summary={`${formatNumber(calories.goal)} kcal`}
          footer={{
            label: caloriesRemaining >= 0 ? 'Remaining' : 'Over target',
            value: `${formatNumber(Math.abs(caloriesRemaining))} kcal`,
          }}
        >
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] items-center gap-2">
            <dl className="m-0 grid gap-2 text-xs text-muted-foreground">
              {macros.map(({ key, label }) => (
                <div key={key} className="grid gap-0.5">
                  <dt>{label}</dt>
                  <dd className="m-0 font-medium text-sm text-foreground tabular-nums">
                    {formatNumber(calories[key])} g
                  </dd>
                </div>
              ))}
            </dl>
            <ChartContainer
              config={caloriesConfig}
              formatValue={(amount) => `${formatNumber(amount)} kcal`}
              hasData={calorieSlices.length > 0}
              className="h-44"
            >
              <PieChart
                label={`Calories: ${formatNumber(calories.total)} of ${formatNumber(calories.goal)} kcal logged`}
                data={calorieSlices}
                margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
              >
                <ChartTooltip cursor={false} />
                <Pie
                  data={calorieSlices}
                  dataKey="kcal"
                  nameKey="metric"
                  variant="donut"
                  innerRadius="64%"
                  outerRadius="96%"
                  stroke="none"
                >
                  <PieCenterLabel value={formatNumber(calories.total)} label="kcal logged" />
                </Pie>
              </PieChart>
            </ChartContainer>
          </div>
        </MetricSection>
        <Separator
          orientation="vertical"
          className="absolute inset-y-0 start-1/2 hidden @min-[34rem]:block"
        />
        <Separator className="absolute inset-x-0 top-1/2 hidden @min-[34rem]:block" />
      </div>
    </section>
  );
}

export { WellnessDashboard, type WellnessDashboardProps };

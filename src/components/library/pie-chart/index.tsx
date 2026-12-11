'use client';

import { type ComponentProps, type ReactNode, useMemo } from 'react';
import {
  Cell,
  Label,
  Pie as RechartsPie,
  PieChart as RechartsPieChart,
  type PieProps as RechartsPieProps,
} from 'recharts';
import { chartSeriesColors, useChart } from '@/components/library/chart';

type PieChartProps = {
  label: string;
  data?: readonly unknown[];
  margin?: ComponentProps<typeof RechartsPieChart>['margin'];
  className?: string;
  children?: ReactNode;
};

type CustomPieProps = Omit<RechartsPieProps, 'dataKey' | 'nameKey' | 'ref'> & {
  data: readonly Record<string, unknown>[];
  dataKey: string;
  nameKey: string;
  variant?: 'pie' | 'donut';
};

type PieCenterLabelProps = {
  value: ReactNode;
  label?: ReactNode;
};

function PieChart({ label, data, margin, className, children }: PieChartProps) {
  if (data && data.length === 0) {
    return (
      <p role="status" className="m-0 grid h-full place-items-center text-sm text-muted-foreground">
        No data to display.
      </p>
    );
  }

  return (
    <RechartsPieChart
      accessibilityLayer
      aria-label={label}
      className={className}
      margin={margin ?? { top: 8, right: 8, bottom: 8, left: 8 }}
    >
      {children}
    </RechartsPieChart>
  );
}

function Pie({
  data,
  dataKey,
  nameKey,
  variant = 'pie',
  innerRadius,
  outerRadius = '82%',
  paddingAngle = 2,
  cornerRadius = 4,
  stroke = 'var(--background)',
  strokeWidth = 2,
  isAnimationActive = 'auto',
  animationDuration = 450,
  animationEasing = 'ease-out',
  children,
  onMouseEnter,
  onMouseLeave,
  ...props
}: CustomPieProps) {
  const { config, activeKey, onHoverKey, fillFor } = useChart();
  const isDonut = variant === 'donut';
  const resolvedInnerRadius = innerRadius ?? (isDonut ? '56%' : 0);

  const slices = useMemo(
    () =>
      data.map((entry, index) => {
        const key = String(entry[nameKey] ?? index);
        const item = config[key];
        const fallback = item?.resolvedColor ?? chartSeriesColors[index % chartSeriesColors.length];
        const fill =
          (typeof entry.fill === 'string' ? entry.fill : undefined) ?? fillFor(key, fallback);
        return { key, fill };
      }),
    [data, nameKey, config, fillFor],
  );

  return (
    <RechartsPie
      data={data as Record<string, unknown>[]}
      dataKey={dataKey}
      nameKey={nameKey}
      innerRadius={resolvedInnerRadius}
      outerRadius={outerRadius}
      paddingAngle={paddingAngle}
      cornerRadius={cornerRadius}
      stroke={stroke}
      strokeWidth={strokeWidth}
      isAnimationActive={isAnimationActive}
      animationDuration={animationDuration}
      animationEasing={animationEasing}
      onMouseEnter={
        onHoverKey
          ? (entry, index, event) => {
              onHoverKey(slices[index]?.key ?? null);
              onMouseEnter?.(entry, index, event);
            }
          : onMouseEnter
      }
      onMouseLeave={
        onHoverKey
          ? (...args) => {
              onHoverKey(null);
              onMouseLeave?.(...args);
            }
          : onMouseLeave
      }
      {...props}
    >
      {slices.map(({ key, fill }) => (
        <Cell key={key} fill={fill} fillOpacity={activeKey && activeKey !== key ? 0.25 : 1} />
      ))}
      {children}
    </RechartsPie>
  );
}

function PieCenterLabel({ value, label }: PieCenterLabelProps) {
  return (
    <Label
      content={({ viewBox }) => {
        if (!viewBox || !('cx' in viewBox) || !('cy' in viewBox)) return null;
        const { cx, cy } = viewBox;
        return (
          <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle">
            <tspan
              x={cx}
              y={label ? (cy ?? 0) - 4 : cy}
              className="fill-foreground text-2xl font-bold tabular-nums"
            >
              {value}
            </tspan>
            {label && (
              <tspan x={cx} y={(cy ?? 0) + 18} className="fill-muted-foreground text-xs">
                {label}
              </tspan>
            )}
          </text>
        );
      }}
    />
  );
}

export {
  type CustomPieProps as PieProps,
  Pie,
  PieCenterLabel,
  type PieCenterLabelProps,
  PieChart,
  type PieChartProps,
};

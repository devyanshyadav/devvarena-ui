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

import { ValueTransition } from '@/hooks/use-value-transition';

type PieChartProps = {
  label: string;
  data?: readonly unknown[];
  margin?: ComponentProps<typeof RechartsPieChart>['margin'];
  className?: string;
  children?: ReactNode;
};

type CustomPieProps = Omit<
  RechartsPieProps,
  'dataKey' | 'nameKey' | 'ref' | 'isAnimationActive'
> & {
  animate?: boolean;
  data: readonly Record<string, unknown>[];
  dataKey: string;
  nameKey: string;
  variant?: 'pie' | 'donut';
};

type PieCenterLabelProps = {
  animate?: boolean;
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
  cornerRadius,
  stroke = 'var(--background)',
  strokeWidth = 2,
  animate = true,
  animationDuration = 450,
  animationEasing = 'ease-out',
  children,
  onMouseEnter,
  onMouseLeave,
  ...props
}: CustomPieProps) {
  const { config, activeKey, onHoverKey, fillFor, cornerRadius: themeRadius } = useChart();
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
      cornerRadius={cornerRadius ?? themeRadius}
      stroke={stroke}
      strokeWidth={strokeWidth}
      isAnimationActive={animate ? 'auto' : false}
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

function PieCenterLabel({ value, label, animate = true }: PieCenterLabelProps) {
  return (
    <Label
      content={({ viewBox }) => {
        if (!viewBox || !('cx' in viewBox) || viewBox.cx == null || viewBox.cy == null) return null;
        const { cx, cy } = viewBox;
        const height = label ? 56 : 36;

        return (
          <foreignObject
            x={cx - 80}
            y={cy - height / 2}
            width={160}
            height={height}
            pointerEvents="none"
          >
            <div className="grid h-full place-content-center justify-items-center text-center">
              {typeof value === 'string' || typeof value === 'number' ? (
                <ValueTransition
                  value={value}
                  enabled={animate}
                  animateOnMount={animate}
                  className="font-bold text-2xl"
                />
              ) : (
                <span className="font-bold text-2xl">{value}</span>
              )}
              {label && <span className="text-muted-foreground text-xs">{label}</span>}
            </div>
          </foreignObject>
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

'use client';

import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import {
  PolarAngleAxis,
  PolarRadiusAxis,
  RadialBar as RechartsRadialBar,
  RadialBarChart as RechartsRadialBarChart,
  type RadialBarProps as RechartsRadialBarProps,
} from 'recharts';
import { ChartTooltip, useChart } from '@/components/library/chart';
import { cn } from '@/lib/utils';

type RadialChartProps<Row extends object> = Pick<
  ComponentProps<typeof RechartsRadialBarChart>,
  | 'barCategoryGap'
  | 'barGap'
  | 'cx'
  | 'cy'
  | 'endAngle'
  | 'innerRadius'
  | 'margin'
  | 'outerRadius'
  | 'startAngle'
> & {
  data: readonly Row[];
  categoryKey: Extract<keyof NoInfer<Row>, string>;
  label: string;
  angleAxisProps?: Omit<ComponentProps<typeof PolarAngleAxis>, 'type'>;
  radiusAxisProps?: Omit<ComponentProps<typeof PolarRadiusAxis>, 'dataKey' | 'type'>;
  className?: string;
  children?: ReactNode;
};

type RadialBarProps = Omit<
  RechartsRadialBarProps,
  'dataKey' | 'fillOpacity' | 'layout' | 'ref' | 'strokeOpacity' | 'isAnimationActive'
> & {
  animate?: boolean;
  dataKey: string;
  fillOpacity?: number;
  strokeOpacity?: number;
};

// Recharts radial items supply a tooltip value but no pointer coordinates.
const radialTooltipStyle: CSSProperties = {
  transform: `translate(
    clamp(0px, calc(var(--radial-pointer-x, 0px) + 12px), calc(var(--radial-width, 100vw) - 100%)),
    clamp(0px, calc(var(--radial-pointer-y, 0px) - 100% - 12px), calc(var(--radial-height, 100vh) - 100%))
  )`,
  transition: 'none',
};

const positionRadialTooltip: NonNullable<
  ComponentProps<typeof RechartsRadialBarChart>['onMouseMove']
> = (_, event) => {
  const chart = event.currentTarget;
  const { left, top, width, height } = chart.getBoundingClientRect();
  if (!width || !height) return;

  chart.style.setProperty(
    '--radial-pointer-x',
    `${((event.clientX - left) * chart.clientWidth) / width}px`,
  );
  chart.style.setProperty(
    '--radial-pointer-y',
    `${((event.clientY - top) * chart.clientHeight) / height}px`,
  );
  chart.style.setProperty('--radial-width', `${chart.clientWidth}px`);
  chart.style.setProperty('--radial-height', `${chart.clientHeight}px`);
};

function RadialTooltip({
  position,
  portal,
  shared = false,
  wrapperStyle,
  ...props
}: ComponentProps<typeof ChartTooltip>) {
  return (
    <ChartTooltip
      cursor={false}
      shared={shared}
      position={position}
      portal={portal}
      wrapperStyle={{
        ...(!position && !portal && !shared ? radialTooltipStyle : undefined),
        ...wrapperStyle,
      }}
      {...props}
    />
  );
}

function RadialChart<Row extends object>({
  data,
  categoryKey,
  label,
  angleAxisProps,
  radiusAxisProps,
  innerRadius = '42%',
  outerRadius = '88%',
  startAngle = 90,
  endAngle = -270,
  className,
  children,
  ...props
}: RadialChartProps<Row>) {
  const { formatValue } = useChart();

  if (data.length === 0) {
    return (
      <p role="status" className="m-0 grid h-full place-items-center text-sm text-muted-foreground">
        No data to display.
      </p>
    );
  }

  return (
    <RechartsRadialBarChart
      data={data}
      layout="radial"
      accessibilityLayer
      onMouseEnter={positionRadialTooltip}
      onMouseMove={positionRadialTooltip}
      onClick={positionRadialTooltip}
      aria-label={label}
      className={cn(
        'motion-safe:[&_.recharts-radial-bar-sector]:[transition:fill-opacity_200ms_ease-out,stroke-opacity_200ms_ease-out]',
        className,
      )}
      innerRadius={innerRadius}
      outerRadius={outerRadius}
      startAngle={startAngle}
      endAngle={endAngle}
      {...props}
    >
      <PolarAngleAxis
        type="number"
        axisLine={false}
        tick={false}
        tickLine={false}
        tickFormatter={formatValue}
        {...angleAxisProps}
      />
      <PolarRadiusAxis
        type="category"
        dataKey={categoryKey}
        axisLine={false}
        tick={false}
        {...radiusAxisProps}
      />
      {children}
    </RechartsRadialBarChart>
  );
}

function RadialBar({
  dataKey,
  name,
  fill,
  fillOpacity = 1,
  strokeOpacity = 1,
  background = { fill: 'var(--muted)' },
  cornerRadius,
  animate = true,
  animationDuration = 450,
  animationEasing = 'ease-out',
  onMouseEnter,
  onMouseLeave,
  ...props
}: RadialBarProps) {
  const { config, fillFor, activeKey, onHoverKey, cornerRadius: themeRadius } = useChart();
  const label = config[dataKey]?.label;
  const emphasis = activeKey && activeKey !== dataKey ? 0.25 : 1;

  return (
    <RechartsRadialBar
      dataKey={dataKey}
      name={name ?? (typeof label === 'string' ? label : dataKey)}
      fill={fill ?? fillFor(dataKey)}
      fillOpacity={fillOpacity * emphasis}
      strokeOpacity={strokeOpacity * emphasis}
      cornerRadius={cornerRadius ?? themeRadius}
      background={background}
      isAnimationActive={animate ? 'auto' : false}
      animationDuration={animationDuration}
      animationEasing={animationEasing}
      onMouseEnter={
        onHoverKey
          ? (...args) => {
              onHoverKey(dataKey);
              onMouseEnter?.(...args);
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
    />
  );
}

export { RadialBar, type RadialBarProps, RadialChart, type RadialChartProps, RadialTooltip };

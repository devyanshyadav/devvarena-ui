'use client';

import { type ComponentProps, type ReactNode, useId } from 'react';
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar as RechartsRadar,
  RadarChart as RechartsRadarChart,
  type RadarProps as RechartsRadarProps,
} from 'recharts';
import { ChartSeriesGradients, chartAxisStyle, useChart } from '@/components/library/chart';

type RadarChartProps<Row extends object> = {
  data: readonly Row[];
  categoryKey: Extract<keyof NoInfer<Row>, string>;
  label: string;
  formatValue?: (value: number) => string;
  showGrid?: boolean;
  gridProps?: ComponentProps<typeof PolarGrid>;
  angleAxisProps?: ComponentProps<typeof PolarAngleAxis>;
  radiusAxisProps?: ComponentProps<typeof PolarRadiusAxis>;
  margin?: ComponentProps<typeof RechartsRadarChart>['margin'];
  outerRadius?: ComponentProps<typeof RechartsRadarChart>['outerRadius'];
  className?: string;
  children?: ReactNode;
};

type RadarProps = Omit<
  RechartsRadarProps<Record<string, unknown>, number>,
  'dataKey' | 'fillOpacity' | 'strokeOpacity' | 'ref' | 'isAnimationActive'
> & {
  animate?: boolean;
  dataKey: string;
  fillOpacity?: number;
  strokeOpacity?: number;
};

const GRID_BAND_STOPS = ['100%', '75%', '50%', '25%'] as const;

function RadarChart<Row extends object>({
  data,
  categoryKey,
  label,
  formatValue,
  showGrid = true,
  gridProps,
  angleAxisProps,
  radiusAxisProps,
  margin,
  outerRadius = '76%',
  className,
  children,
}: RadarChartProps<Row>) {
  const { formatValue: chartFormatValue } = useChart();

  if (data.length === 0) {
    return (
      <p role="status" className="m-0 grid h-full place-items-center text-sm text-muted-foreground">
        No data to display.
      </p>
    );
  }

  return (
    <RechartsRadarChart
      data={data}
      accessibilityLayer
      aria-label={label}
      className={className}
      margin={margin ?? { top: 12, right: 24, bottom: 12, left: 24 }}
      outerRadius={outerRadius}
    >
      {showGrid &&
        GRID_BAND_STOPS.map((stop, index) => (
          <PolarGrid
            key={stop}
            gridType={gridProps?.gridType}
            polarRadius={[stop as unknown as number]}
            radialLines={false}
            stroke="none"
            fill={index % 2 === 0 ? 'var(--muted)' : 'var(--card)'}
            fillOpacity={index % 2 === 0 ? 0.55 : 1}
          />
        ))}
      {showGrid && <PolarGrid stroke="var(--border)" {...gridProps} />}
      <PolarAngleAxis
        dataKey={categoryKey}
        axisLine={false}
        tickLine={false}
        tick={chartAxisStyle.tick}
        {...angleAxisProps}
      />
      <PolarRadiusAxis
        axisLine={false}
        tick={false}
        tickFormatter={formatValue ?? chartFormatValue}
        {...radiusAxisProps}
      />
      {children}
    </RechartsRadarChart>
  );
}

function Radar({
  dataKey,
  name,
  fill,
  fillOpacity,
  stroke,
  strokeWidth = 2,
  strokeOpacity = 1,
  animate = true,
  animationDuration = 450,
  animationEasing = 'ease-out',
  onMouseEnter,
  onMouseLeave,
  ...props
}: RadarProps) {
  const { config, activeKey, onHoverKey, surface } = useChart();
  const id = useId();
  const series = config[dataKey];
  const color = series?.resolvedColor ?? 'var(--chart-1)';
  const fillId = surface === 'bevel' && fill == null ? `${id}-radar-fill` : undefined;
  const strokeId = surface === 'bevel' && stroke == null ? `${id}-radar-stroke` : undefined;
  const emphasis = activeKey && activeKey !== dataKey ? 0.25 : 1;

  return (
    <>
      <ChartSeriesGradients color={color} fillId={fillId} strokeId={strokeId} />
      <RechartsRadar
        dataKey={dataKey}
        name={name ?? (typeof series?.label === 'string' ? series.label : dataKey)}
        fill={fill ?? (fillId ? `url(#${fillId})` : color)}
        fillOpacity={(fillOpacity ?? (fillId ? 1 : 0.32)) * emphasis}
        stroke={stroke ?? (strokeId ? `url(#${strokeId})` : color)}
        strokeWidth={strokeWidth}
        strokeOpacity={strokeOpacity * emphasis}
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
    </>
  );
}

export { Radar, RadarChart, type RadarChartProps, type RadarProps };

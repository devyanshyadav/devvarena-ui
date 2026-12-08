'use client';

import { pattern, patterns, ReferenceArea } from 'recharts';
import { BarChart } from '@/components/library/bar-chart';

const actual = pattern({ ...patterns.diagonal, color: 'var(--background)' });

const data = [
  { team: 'Platform', budget: 72, actual: 68 },
  { team: 'Growth', budget: 79, actual: 84 },
  { team: 'Support', budget: 54, actual: 58 },
  { team: 'Design', budget: 65, actual: 62 },
];

function BarChartCustomPatternDemo() {
  return (
    <BarChart
      label="Budget utilization by team"
      categoryKey="team"
      data={data}
      orientation="horizontal"
      className="max-w-2xl"
      formatValue={(value) => `${value}%`}
      series={[
        { dataKey: 'budget', label: 'Budget' },
        { dataKey: 'actual', label: 'Actual', fill: { definition: actual } },
      ]}
    >
      <ReferenceArea x1={60} x2={75} fill="var(--chart-2)" fillOpacity={0.1} stroke="none" />
    </BarChart>
  );
}

export { BarChartCustomPatternDemo };

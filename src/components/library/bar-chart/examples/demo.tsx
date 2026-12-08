'use client';

import { BarChart } from '@/components/library/bar-chart';

const data = [
  { category: 'Jan', orders: 84 },
  { category: 'Feb', orders: 106 },
  { category: 'Mar', orders: 91 },
  { category: 'Apr', orders: 132 },
  { category: 'May', orders: 119 },
  { category: 'Jun', orders: 146 },
];

function BarChartDemo() {
  return (
    <BarChart
      label="Monthly orders"
      categoryKey="category"
      data={data}
      className="max-w-2xl"
      series={[{ dataKey: 'orders', label: 'Orders' }]}
    />
  );
}

export { BarChartDemo };

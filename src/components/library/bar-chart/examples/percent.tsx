'use client';

import { BarChart } from '@/components/library/bar-chart';

const data = [
  { category: 'Jan', mobile: 64, desktop: 31, tablet: 5 },
  { category: 'Feb', mobile: 78, desktop: 41, tablet: 9 },
  { category: 'Mar', mobile: 83, desktop: 53, tablet: 12 },
  { category: 'Apr', mobile: 109, desktop: 44, tablet: 8 },
];

function BarChartPercentDemo() {
  return (
    <BarChart
      label="Traffic by device"
      categoryKey="category"
      data={data}
      className="max-w-2xl"
      mode="percent"
      series={[
        { dataKey: 'mobile', label: 'Mobile' },
        { dataKey: 'desktop', label: 'Desktop' },
        { dataKey: 'tablet', label: 'Tablet' },
      ]}
    />
  );
}

export { BarChartPercentDemo };

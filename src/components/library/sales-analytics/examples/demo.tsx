'use client';

import { SalesAnalytics, type SalesAnalyticsProps } from '@/components/library/sales-analytics';

const metrics = [
  {
    title: 'Total Sales',
    value: 82.99,
    format: 'currency',
    change: 0.026,
    rows: [
      { label: 'Online Store', value: 50.99, change: 0.032 },
      { label: 'Facebook', value: 32, change: -0.07 },
    ],
    series: [
      { key: 'yesterday', label: 'Yesterday' },
      { key: 'today', label: 'Today' },
    ],
    data: [
      { time: '12 AM', yesterday: 0, today: 0 },
      { time: '4 AM', yesterday: 5, today: 0 },
      { time: '8 AM', yesterday: 0, today: 0 },
      { time: '12 PM', yesterday: 0, today: 10 },
      { time: '4 PM', yesterday: 0, today: 0 },
      { time: '8 PM', yesterday: 0, today: 0 },
      { time: '11 PM', yesterday: 0, today: 0 },
    ],
  },
  {
    title: 'Repeat Customer Rate',
    value: 0.0544,
    format: 'percent',
    change: 0.026,
    rows: [
      { label: 'Online Store', value: 0.1299, change: 0.022 },
      { label: 'Facebook', value: 0.16, change: -0.03 },
    ],
    series: [
      { key: 'firstTime', label: 'First Time' },
      { key: 'returning', label: 'Returning' },
    ],
    data: [
      { time: '12 AM', firstTime: 0, returning: 0 },
      { time: '4 AM', firstTime: 6, returning: 10 },
      { time: '8 AM', firstTime: 0, returning: 3 },
      { time: '12 PM', firstTime: 0, returning: 0 },
      { time: '4 PM', firstTime: 0, returning: 0 },
      { time: '8 PM', firstTime: 0, returning: 0 },
      { time: '11 PM', firstTime: 0, returning: 0 },
    ],
  },
] satisfies SalesAnalyticsProps['metrics'];

function SalesAnalyticsDemo() {
  return <SalesAnalytics metrics={metrics} />;
}

export { SalesAnalyticsDemo };

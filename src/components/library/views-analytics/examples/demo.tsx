'use client';

import { ViewsAnalytics, type ViewsAnalyticsProps } from '@/components/library/views-analytics';

const data = {
  day: {
    previousTotal: 12_378,
    points: [
      { label: '12 AM', views: 1660 },
      { label: '3 AM', views: 1810 },
      { label: '6 AM', views: 1590 },
      { label: '9 AM', views: 2110 },
      { label: '12 PM', views: 1620 },
      { label: '3 PM', views: 1700 },
      { label: '6 PM', views: 1220 },
      { label: '9 PM', views: 990 },
    ],
  },
  week: {
    previousTotal: 91_400,
    points: [
      { label: 'Mon', views: 12_700 },
      { label: 'Tue', views: 15_600 },
      { label: 'Wed', views: 14_200 },
      { label: 'Thu', views: 17_300 },
      { label: 'Fri', views: 16_100 },
      { label: 'Sat', views: 11_200 },
      { label: 'Sun', views: 10_400 },
    ],
  },
  month: {
    previousTotal: 422_000,
    points: [
      { label: '1–7', views: 96_300 },
      { label: '8–14', views: 97_500 },
      { label: '15–21', views: 110_800 },
      { label: '22–28', views: 102_100 },
    ],
  },
} satisfies ViewsAnalyticsProps['data'];

function ViewsAnalyticsDemo() {
  return <ViewsAnalytics data={data} />;
}

export { ViewsAnalyticsDemo };

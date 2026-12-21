'use client';

import {
  WellnessDashboard,
  type WellnessDashboardProps,
} from '@/components/library/wellness-dashboard';

const data = {
  walking: { distance: 6, goal: 10, steps: 7820 },
  sleep: {
    goal: 8,
    history: [
      { day: 'Mon', hours: 6.75 },
      { day: 'Tue', hours: 7.4 },
      { day: 'Wed', hours: 6.6 },
      { day: 'Thu', hours: 8.2 },
      { day: 'Fri', hours: 7.1 },
      { day: 'Sat', hours: 8.4 },
      { day: 'Sun', hours: 7 + 34 / 60 },
    ],
  },
  weight: {
    history: [
      { day: 'Mon', kilograms: 74.2 },
      { day: 'Tue', kilograms: 74 },
      { day: 'Wed', kilograms: 74.4 },
      { day: 'Fri', kilograms: 73.9 },
      { day: 'Sun', kilograms: 74.1 },
    ],
  },
  calories: { total: 1989, goal: 2500, carbohydrates: 230, protein: 120, fat: 65 },
} satisfies Pick<WellnessDashboardProps, 'walking' | 'sleep' | 'weight' | 'calories'>;

function WellnessDashboardDemo() {
  return <WellnessDashboard {...data} className="max-w-3xl" />;
}

export { WellnessDashboardDemo };

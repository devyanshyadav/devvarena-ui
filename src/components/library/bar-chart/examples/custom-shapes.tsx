'use client';

import { type BarShapeProps, Rectangle } from 'recharts';
import { BarChart } from '@/components/library/bar-chart';

const data = [
  { week: 'Week 1', planned: 20, completed: 18 },
  { week: 'Week 2', planned: 24, completed: 22 },
  { week: 'Week 3', planned: 26, completed: 25 },
  { week: 'Week 4', planned: 29, completed: 28 },
];

function CapsuleBar(props: BarShapeProps) {
  return <Rectangle {...props} radius={Math.min(props.width, Math.abs(props.height)) / 2} />;
}

// function ChamferedBar({ x, y, width, height, fill, fillOpacity }: BarShapeProps) {
//   const cut = Math.min(width / 3, Math.abs(height) / 2, 8);
//   const edge = Math.sign(height) * cut;

//   return (
//     <path
//       d={`M ${x} ${y + edge} L ${x + cut} ${y} H ${x + width - cut} L ${x + width} ${y + edge} V ${y + height} H ${x} Z`}
//       fill={fill}
//       fillOpacity={fillOpacity}
//     />
//   );
// }

function BarChartCustomShapesDemo() {
  return (
    <BarChart
      label="Planned and completed tasks"
      categoryKey="week"
      data={data}
      className="max-w-2xl"
      series={[
        { dataKey: 'planned', label: 'Planned', shape: CapsuleBar },
        { dataKey: 'completed', label: 'Completed', shape: CapsuleBar },
      ]}
    />
  );
}

export { BarChartCustomShapesDemo };

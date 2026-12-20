'use client';

import { FunnelChart } from '@/components/library/funnel-chart';

const stages = [
  { id: 'view', label: 'Product view', value: 14280 },
  { id: 'cart', label: 'Added to cart', value: 8500 },
  { id: 'checkout', label: 'Checkout', value: 4770 },
  { id: 'purchase', label: 'Purchased', value: 3180 },
];

const color = 'oklch(from var(--chart-1) calc(l - 0.025) calc(c * 1.12) h)';
const mesh = [
  `radial-gradient(ellipse 37% 45% at 38% 44%, color-mix(in oklch, ${color} var(--checkout-glow), transparent), transparent 100%)`,
  `radial-gradient(ellipse 36% 45% at 57% 61%, color-mix(in oklch, ${color} calc(var(--checkout-glow) * 0.75), transparent), transparent 100%)`,
  `radial-gradient(ellipse 26% 35% at 64% 39%, color-mix(in oklch, ${color} calc(var(--checkout-glow) * 0.58), transparent), transparent 100%)`,
].join(', ');

function FunnelChartDemo() {
  return (
    <FunnelChart
      label="Checkout conversion"
      stages={stages}
      color={color}
      gap={2}
      className="h-90 max-w-2xl rounded-lg p-3 [--checkout-glow:8%] dark:[--checkout-glow:24%]"
      style={{ backgroundImage: mesh }}
    />
  );
}

export { FunnelChartDemo };

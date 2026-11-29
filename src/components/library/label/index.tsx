'use client';

import { Label as SDKLabel } from '@ui-sdk/react/label';
import type { ComponentProps } from 'react';
import { partClass } from '@/lib/devvarena-ui';

type LabelProps = ComponentProps<typeof SDKLabel>;

function Label({ className, ...props }: LabelProps) {
  return (
    <SDKLabel {...props} className={partClass('peer-disabled:cursor-not-allowed', className)} />
  );
}

export { Label, type LabelProps };

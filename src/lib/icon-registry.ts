import type { ComponentType } from 'react';
import type { SoftIconProps } from '@/components/library/soft-icons';
import * as SoftIcons from '@/components/library/soft-icons';

type IconKey<K extends string> = K extends `${infer Name}Icon` ? Uncapitalize<Name> : never;

export type IconName = IconKey<keyof typeof SoftIcons>;

/** Auto-derived catalog of all exported soft icons (sorted A–Z) for browsing; import named icons directly in product components. */
export const iconRegistry = Object.fromEntries(
  Object.entries(SoftIcons)
    .filter(([key]) => key.endsWith('Icon'))
    .map(([key, Icon]) => [key.slice(0, 1).toLowerCase() + key.slice(1, -4), Icon] as const)
    .sort(([a], [b]) => a.localeCompare(b)),
) as Record<IconName, ComponentType<SoftIconProps>>;

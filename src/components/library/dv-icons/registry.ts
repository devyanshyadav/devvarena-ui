import type { ComponentType } from 'react';
import type { DvIconProps } from '@/components/library/dv-icons';
import * as DvIcons from '@/components/library/dv-icons';

type IconKey<K extends string> = K extends `Dv${infer Name}` ? Uncapitalize<Name> : never;

export type IconName = IconKey<keyof typeof DvIcons>;

/** Auto-derived catalog of all exported Dv icons (sorted A–Z) for browsing; import named icons directly in product components. */
export const iconRegistry = Object.fromEntries(
  Object.entries(DvIcons)
    .filter(([key]) => key.startsWith('Dv'))
    .map(([key, Icon]) => [key.slice(2, 3).toLowerCase() + key.slice(3), Icon] as const)
    .sort(([a], [b]) => a.localeCompare(b)),
) as Record<IconName, ComponentType<DvIconProps>>;

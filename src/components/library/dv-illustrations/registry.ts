import type { ComponentType } from 'react';
import type { DvIllustrationProps } from '@/components/library/dv-illustrations';
import * as DvIllustrations from '@/components/library/dv-illustrations';

type IllustrationKey<K extends string> = K extends `Dv${infer Name}` ? Uncapitalize<Name> : never;

export type IllustrationName = IllustrationKey<keyof typeof DvIllustrations>;

/** Auto-derived catalog of all exported Dv illustrations (sorted A–Z) for browsing; import named illustrations directly in product components. */
export const illustrationRegistry = Object.fromEntries(
  Object.entries(DvIllustrations)
    .filter(([key]) => key.startsWith('Dv'))
    .map(
      ([key, Illustration]) =>
        [key.slice(2, 3).toLowerCase() + key.slice(3), Illustration] as const,
    )
    .sort(([a], [b]) => a.localeCompare(b)),
) as Record<IllustrationName, ComponentType<DvIllustrationProps>>;

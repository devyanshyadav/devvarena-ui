import type { ComponentType } from 'react';
import type { SoftIllustrationProps } from '@/components/library/soft-illustrations';
import * as SoftIllustrations from '@/components/library/soft-illustrations';

type IllustrationKey<K extends string> = K extends `${infer Name}Illustration`
  ? Uncapitalize<Name>
  : never;

export type IllustrationName = IllustrationKey<keyof typeof SoftIllustrations>;

/** Auto-derived catalog of all exported soft illustrations (sorted A–Z) for browsing; import named illustrations directly in product components. */
export const illustrationRegistry = Object.fromEntries(
  Object.entries(SoftIllustrations)
    .filter(([key]) => key.endsWith('Illustration'))
    .map(
      ([key, Illustration]) =>
        [key.slice(0, 1).toLowerCase() + key.slice(1, -12), Illustration] as const,
    )
    .sort(([a], [b]) => a.localeCompare(b)),
) as Record<IllustrationName, ComponentType<SoftIllustrationProps>>;

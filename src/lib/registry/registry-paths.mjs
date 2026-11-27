/** Present after `shadcn init`; not shipped or listed in this registry. */
export const assumedConsumerSrcPaths = new Set(['src/lib/utils.ts']);

export function isAssumedConsumerSrcPath(relative) {
  return Boolean(relative && assumedConsumerSrcPaths.has(relative));
}

export function coerceRegistryPath(file) {
  if (typeof file === 'string') return file;
  throw new TypeError('Registry files must be path strings.');
}

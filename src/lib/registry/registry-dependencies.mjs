/**
 * Resolve this registry's items locally; leave upstream names, namespaces, and URLs intact.
 * @param {readonly string[] | undefined} dependencies
 * @param {ReadonlySet<string>} localNames
 * @param {string} origin
 */
export function resolveRegistryDependencies(dependencies, localNames, origin) {
  return dependencies?.map((dependency) =>
    localNames.has(dependency)
      ? new URL(`/api/r/${encodeURIComponent(dependency)}`, origin).href
      : dependency,
  );
}

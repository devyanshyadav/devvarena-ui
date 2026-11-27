/** Only visual tokens are accepted. Remote CSS, font imports and registry files are never executed. */
export type SiteTheme = {
  name: string;
  title: string;
  light: Record<string, string>;
  dark: Record<string, string>;
  shared: Record<string, string>;
};
const record = (value: unknown): Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
function tokens(value: unknown) {
  const result: Record<string, string> = {};
  for (const [name, raw] of Object.entries(record(value))) {
    if (!/^[a-z][a-z0-9-]{0,79}$/.test(name) || name.startsWith('fd-')) continue;
    if (typeof raw !== 'string' || !raw.trim() || raw.length > 500) continue;
    // Preserve registry token names/values; reject declaration or resource injection.
    if (/[;{}<>@\\]/.test(raw) || /url\s*\(|expression\s*\(|\/\*/i.test(raw)) continue;
    result[name] = raw;
  }
  return result;
}
export function parseSiteTheme(value: unknown): SiteTheme | null {
  const item = record(value),
    vars = record(item.cssVars);
  if (typeof item.name !== 'string' || !/^[a-z0-9][a-z0-9-]{0,99}$/.test(item.name)) return null;
  const light = tokens(vars.light ?? item.light),
    dark = tokens(vars.dark ?? item.dark),
    shared = tokens(vars.theme ?? item.shared);
  if (
    !light.background ||
    !light.foreground ||
    !light.primary ||
    !dark.background ||
    !dark.foreground ||
    !dark.primary
  )
    return null;
  return {
    name: item.name,
    title:
      typeof item.title === 'string' ? item.title.slice(0, 100) : item.name.replaceAll('-', ' '),
    light,
    dark,
    shared,
  };
}
export function parseThemeCatalog(value: unknown): SiteTheme[] {
  const items = record(value).items;
  if (!Array.isArray(items)) throw new Error('Invalid theme catalog.');
  const seen = new Set<string>();
  return items.slice(0, 200).flatMap((item) => {
    const theme = parseSiteTheme(item);
    if (!theme || seen.has(theme.name)) return [];
    seen.add(theme.name);
    return [theme];
  });
}
export function siteThemeVars(theme: SiteTheme | null, isDark: boolean): Record<string, string> {
  if (!theme) return {};
  return Object.fromEntries(
    Object.entries({ ...theme.shared, ...(isDark ? theme.dark : theme.light) }).map(
      ([key, value]) => [`--${key}`, value],
    ),
  );
}
export function siteThemeCss(theme: SiteTheme | null): string {
  if (!theme) return '';
  const block = (mode: 'light' | 'dark') =>
    Object.entries(siteThemeVars(theme, mode === 'dark'))
      .map(([key, value]) => `${key}:${value};`)
      .join('');
  return `:root:not(.dark){${block('light')}}:root.dark{${block('dark')}}`;
}

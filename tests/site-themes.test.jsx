import { expect, test } from 'bun:test';
import { parseSiteTheme, parseThemeCatalog, siteThemeCss } from '../src/lib/theme/site-themes';

const palette = { background: '#fff', foreground: '#111', primary: 'oklch(0.6 0.2 250)' };
const item = {
  name: 'ocean-breeze',
  title: 'Ocean Breeze',
  cssVars: {
    theme: { radius: '0.5rem', 'font-sans': 'Remote Font' },
    light: palette,
    dark: { ...palette, background: '#111', foreground: '#fff' },
  },
};
test('registry and saved snapshot round trip preserve original registry variable names', () => {
  const theme = parseSiteTheme(item);
  expect(theme.shared).toEqual({ radius: '0.5rem', 'font-sans': 'Remote Font' });
  const storedSnapshot = JSON.stringify(theme);
  expect(parseSiteTheme(JSON.parse(storedSnapshot))).toEqual(theme);
  expect(siteThemeCss(theme)).toContain(':root.dark');
  expect(siteThemeCss(theme)).toContain('--primary:oklch(0.6 0.2 250)');
  expect(siteThemeCss(theme)).not.toContain('--fd-');
  expect(siteThemeCss(null)).toBe('');
});
test('remote CSS, URLs, malformed colors and selector injection are never emitted', () => {
  const parsed = parseSiteTheme({
    ...item,
    cssVars: {
      ...item.cssVars,
      light: {
        ...palette,
        card: 'url(https://example.com/x)',
        accent: 'red;}body{display:none}',
        radius: '1rem; color:red',
        'font-sans': 'url(x)',
        shadow: 'url(x)',
      },
    },
  });
  const css = siteThemeCss(parsed);
  for (const value of ['url(', 'display:none', 'shadow:']) expect(css).not.toContain(value);
  expect(parseSiteTheme({ ...item, name: 'evil}body{' })).toBeNull();
  expect(parseSiteTheme({ name: 'incomplete' })).toBeNull();
});
test('catalog validates shape and removes duplicate or invalid themes', () => {
  expect(parseThemeCatalog({ items: [item, item, { name: 'invalid' }] })).toHaveLength(1);
  expect(() => parseThemeCatalog({ items: 'invalid' })).toThrow();
});

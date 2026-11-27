'use client';

import { useTheme } from 'fumadocs-ui/provider/base';
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { Button } from '@/components/library/button';
import {
  Popover,
  PopoverBody,
  PopoverContent,
  PopoverFooter,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/library/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectTrigger,
  SelectValue,
} from '@/components/library/select';
import { CaretLeftIcon, CaretRightIcon, SwatchIcon } from '@/components/library/soft-icons';
import { parseSiteTheme, type SiteTheme, siteThemeCss } from '@/lib/theme/site-themes';

const storageKey = 'component-lib:site-theme:v1';
export const SiteThemeContext = createContext<{
  saved: SiteTheme | null;
  ready: boolean;
  apply: (theme: SiteTheme | null) => boolean;
} | null>(null);

/** Application theming only; reusable library components remain independent of this provider. */
export function SiteThemeProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<SiteTheme | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) setSaved(parseSiteTheme(JSON.parse(raw)));
    } catch {
      /* Keep the default theme when storage is unavailable or corrupt. */
    }
    setReady(true);
    const sync = (event: StorageEvent) => {
      if (event.key !== storageKey) return;
      try {
        setSaved(event.newValue ? parseSiteTheme(JSON.parse(event.newValue)) : null);
      } catch {
        /* Ignore corrupt external values. */
      }
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);
  const apply = useCallback((theme: SiteTheme | null) => {
    setSaved(theme);
    try {
      if (theme) localStorage.setItem(storageKey, JSON.stringify(theme));
      else localStorage.removeItem(storageKey);
      return true;
    } catch {
      return false;
    }
  }, []);
  const value = useMemo(() => ({ saved, ready, apply }), [saved, ready, apply]);
  return (
    <SiteThemeContext value={value}>
      <style data-site-theme>{siteThemeCss(saved)}</style>
      {children}
    </SiteThemeContext>
  );
}

export function SiteThemePicker() {
  const context = useContext(SiteThemeContext);
  if (!context) throw new Error('SiteThemePicker requires SiteThemeProvider.');
  const { saved, ready, apply } = context;
  const { resolvedTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [themes, setThemes] = useState<SiteTheme[]>([]);
  const selection = saved?.name ?? 'default';
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!open || themes.length) return;
    const controller = new AbortController();
    setLoading(true);
    setError('');
    fetch(attempt ? `/api/themes?retry=${attempt}` : '/api/themes', { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error('Themes could not be loaded.');
        const data = await response.json();
        if (!Array.isArray(data.themes)) throw new Error('Invalid catalog.');
        const valid = data.themes
          .map(parseSiteTheme)
          .filter((item: SiteTheme | null): item is SiteTheme => item !== null);
        if (!valid.length) throw new Error('No themes available.');
        if (!controller.signal.aborted) setThemes(valid);
      })
      .catch(() => {
        if (!controller.signal.aborted)
          setError('Unable to load themes. Your current theme is unchanged.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [open, themes.length, attempt]);
  const options = [
    { value: 'default', label: 'Project default' },
    ...themes.map((theme) => ({ value: theme.name, label: theme.title })),
  ];
  if (saved && !themes.some((theme) => theme.name === saved.name))
    options.push({ value: saved.name, label: saved.title });
  const candidate = saved;

  const applySelection = (value: string) => {
    const nextTheme =
      value === 'default'
        ? null
        : (themes.find((theme) => theme.name === value) ?? (saved?.name === value ? saved : null));
    setMessage(
      apply(nextTheme) ? '' : 'Theme applied for this session. Browser storage is unavailable.',
    );
  };

  const currentIndex = Math.max(
    0,
    options.findIndex((option) => option.value === selection),
  );
  const stepTheme = (delta: number) => {
    if (options.length < 2) return;
    const nextIndex = (currentIndex + delta + options.length) % options.length;
    applySelection(options[nextIndex]?.value ?? 'default');
  };

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        setMessage('');
      }}
    >
      <PopoverTrigger
        disabled={!ready}
        variant="ghost"
        size={'icon-sm'}
        aria-label="Customize theme"
        title="Customize theme"
      >
        <SwatchIcon aria-hidden="true" />
      </PopoverTrigger>
      <PopoverContent align="center" side="bottom">
        <PopoverHeader className="flex-row items-center justify-between">
          <PopoverTitle>Customize theme</PopoverTitle>
          <div className="flex items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Previous theme"
              title="Previous theme"
              disabled={loading || options.length < 2}
              onClick={() => stepTheme(-1)}
            >
              <CaretLeftIcon aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Next theme"
              title="Next theme"
              disabled={loading || options.length < 2}
              onClick={() => stepTheme(1)}
            >
              <CaretRightIcon aria-hidden="true" />
            </Button>
          </div>
        </PopoverHeader>
        <PopoverBody className="flex flex-col gap-3">
          <Select
            items={options}
            value={selection}
            onValueChange={(value) => {
              if (!value) return;
              applySelection(value);
            }}
          >
            <SelectTrigger aria-label="Theme preset">
              <SelectValue />
            </SelectTrigger>
            <SelectContent mobileTitle="Theme presets" alignItemWithTrigger={false}>
              {options.map((option) => {
                const theme =
                  themes.find((item) => item.name === option.value) ??
                  (saved?.name === option.value ? saved : null);
                const palette = theme
                  ? resolvedTheme === 'dark'
                    ? theme.dark
                    : theme.light
                  : null;
                return (
                  <SelectItem key={option.value} value={option.value}>
                    <span aria-hidden="true" className="flex shrink-0 -space-x-1">
                      {['primary', 'secondary', 'accent'].map((token, index) => (
                        <span
                          key={token}
                          style={{
                            backgroundColor:
                              palette?.[token] ?? ['#71717a', '#d4d4d8', '#a1a1aa'][index],
                          }}
                          className="size-3.5 rounded-full border border-popover shadow-[0_0_0_1px_rgb(0_0_0/0.06)]"
                        />
                      ))}
                    </span>
                    <SelectItemText>{option.label}</SelectItemText>
                    <SelectItemIndicator />
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
          {loading && (
            <p role="status" className="m-0 text-xs text-muted-foreground">
              Loading presets…
            </p>
          )}
          {error && (
            <div role="alert" className="text-xs text-destructive">
              {error}
              <Button variant="link" size="sm" onClick={() => setAttempt((value) => value + 1)}>
                Retry
              </Button>
            </div>
          )}
          <div className="flex items-center justify-between gap-3">
            <div aria-hidden="true" className="flex gap-2">
              {['background', 'primary', 'secondary', 'accent'].map((key) => (
                <span
                  key={key}
                  style={{
                    backgroundColor: candidate
                      ? (resolvedTheme === 'dark' ? candidate.dark : candidate.light)[key]
                      : `var(--${key})`,
                  }}
                  className="size-6 rounded-full border border-border"
                />
              ))}
            </div>
            <Button
              variant="outline"
              size="sm"
              disabled={!saved}
              onClick={() =>
                setMessage(
                  apply(null)
                    ? ''
                    : 'Default restored for this session. Browser storage is unavailable.',
                )
              }
            >
              Reset
            </Button>
          </div>
          {message && (
            <p role="status" className="m-0 text-xs text-muted-foreground">
              {message}
            </p>
          )}
        </PopoverBody>
        <PopoverFooter>
          <a
            href="https://tweakcn.com"
            target="_blank"
            rel="noreferrer"
            className="text-xs text-muted-foreground underline underline-offset-4"
          >
            Themes by tweakcn
          </a>
        </PopoverFooter>
      </PopoverContent>
    </Popover>
  );
}

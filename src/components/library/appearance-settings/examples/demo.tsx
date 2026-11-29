'use client';

import { useTheme } from 'fumadocs-ui/provider/base';
import { createInstance } from 'i18next';
import { useEffect, useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, AlertContent, AlertIcon, AlertTitle } from '@/components/library/alert';
import {
  AccentColorOption,
  ThemePreviewOption,
} from '@/components/library/appearance-settings/examples/helper';
import { Button } from '@/components/library/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardHeaderText,
  CardTitle,
} from '@/components/library/card';
import { DvImage, DvSparkle, DvSwatch, DvVideo } from '@/components/library/dv-icons';
import { Label } from '@/components/library/label';
import {
  List,
  ListItem,
  ListItemAction,
  ListItemContent,
  ListItemDescription,
  ListItemMedia,
  ListItems,
  ListItemTitle,
} from '@/components/library/list';
import { RadioGroup } from '@/components/library/radio';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectTrigger,
  SelectValue,
} from '@/components/library/select';
import { Switch, SwitchThumb } from '@/components/library/switch';

const defaults = {
  language: 'en',
  theme: 'system' as 'system' | 'light' | 'dark',
  accent: 'violet',
  reduceMotion: false,
  autoplay: false,
  highQuality: true,
};
const en = {
  appearance: 'Appearance',
  intro: 'Make your workspace feel like you.',
  language: 'Language',
  languageHelp: 'Choose the language of your workspace.',
  theme: 'Interface theme',
  themeHelp: 'Choose your preferred appearance.',
  system: 'Auto',
  light: 'Light',
  dark: 'Dark',
  accent: 'Accent color',
  accentHelp: 'A little personality for your interface.',
  coral: 'Coral',
  gold: 'Gold',
  mint: 'Mint',
  violet: 'Violet',
  rose: 'Rose',
  reduceMotion: 'Reduce motion',
  autoplay: 'Auto play',
  highQuality: 'High quality images',
  reset: 'Reset to default',
  cancel: 'Cancel',
  save: 'Save preferences',
  saved: 'Preferences saved.',
  unsaved: 'Unsaved changes',
  statusHelp: 'Save your preferences to keep these changes.',
  savedHelp: 'Your preferences are up to date.',
  discarded: 'Changes discarded.',
  restored: 'Defaults restored. Save to apply.',
  systemMotion: 'Your system already requests reduced motion.',
};
const es: typeof en = {
  appearance: 'Apariencia',
  intro: 'Haz que tu espacio de trabajo sea tuyo.',
  language: 'Idioma',
  languageHelp: 'Elige el idioma de tu espacio de trabajo.',
  theme: 'Tema de la interfaz',
  themeHelp: 'Elige tu apariencia preferida.',
  system: 'Automático',
  light: 'Claro',
  dark: 'Oscuro',
  accent: 'Color de acento',
  accentHelp: 'Un toque de personalidad para tu interfaz.',
  coral: 'Coral',
  gold: 'Dorado',
  mint: 'Menta',
  violet: 'Violeta',
  rose: 'Rosa',
  reduceMotion: 'Reducir movimiento',
  autoplay: 'Reproducción automática',
  highQuality: 'Imágenes de alta calidad',
  reset: 'Restablecer valores',
  cancel: 'Cancelar',
  save: 'Guardar preferencias',
  saved: 'Preferencias guardadas.',
  unsaved: 'Cambios sin guardar',
  statusHelp: 'Guarda tus preferencias para conservar estos cambios.',
  savedHelp: 'Tus preferencias están actualizadas.',
  discarded: 'Cambios descartados.',
  restored: 'Valores restablecidos. Guarda para aplicar.',
  systemMotion: 'Tu sistema ya solicita movimiento reducido.',
};
const hi: typeof en = {
  appearance: 'दिखावट',
  intro: 'अपने कार्यक्षेत्र को अपने अनुसार बनाएँ।',
  language: 'भाषा',
  languageHelp: 'अपने कार्यक्षेत्र की भाषा चुनें।',
  theme: 'इंटरफ़ेस थीम',
  themeHelp: 'अपनी पसंद की दिखावट चुनें।',
  system: 'स्वचालित',
  light: 'हल्की',
  dark: 'गहरी',
  accent: 'मुख्य रंग',
  accentHelp: 'अपने इंटरफ़ेस को एक अलग पहचान दें।',
  coral: 'मूंगा',
  gold: 'सुनहरा',
  mint: 'पुदीना',
  violet: 'बैंगनी',
  rose: 'गुलाबी',
  reduceMotion: 'गतिविधि कम करें',
  autoplay: 'अपने आप चलाएँ',
  highQuality: 'उच्च गुणवत्ता वाली छवियाँ',
  reset: 'डिफ़ॉल्ट बहाल करें',
  cancel: 'रद्द करें',
  save: 'पसंद सहेजें',
  saved: 'पसंद सहेज दी गई हैं।',
  unsaved: 'बदलाव अभी सहेजे नहीं गए हैं',
  statusHelp: 'इन बदलावों को रखने के लिए अपनी पसंद सहेजें।',
  savedHelp: 'आपकी पसंद अद्यतित है।',
  discarded: 'बदलाव रद्द कर दिए गए हैं।',
  restored: 'डिफ़ॉल्ट बहाल हैं। लागू करने के लिए सहेजें।',
  systemMotion: 'आपका सिस्टम पहले से कम गतिविधि का अनुरोध करता है।',
};
const resources = {
  en: { translation: en },
  es: { translation: es },
  hi: { translation: hi },
};

const languages = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Español' },
  { value: 'hi', label: 'हिन्दी' },
];
const accents = [
  { value: 'coral', label: 'Coral', color: '#dc7b72' },
  { value: 'gold', label: 'Gold', color: '#e9c653' },
  { value: 'mint', label: 'Mint', color: '#7cc5a3' },
  { value: 'violet', label: 'Violet', color: '#7960d8' },
  { value: 'rose', label: 'Rose', color: '#cd7db4' },
];
const toggles = [
  { key: 'reduceMotion', label: 'Reduce motion', icon: DvSparkle },
  { key: 'autoplay', label: 'Auto play', icon: DvVideo },
  { key: 'highQuality', label: 'High quality images', icon: DvImage },
] as const;

export function AppearanceSettingsDemo() {
  const id = useId();
  const { theme: appTheme, setTheme } = useTheme();
  const [i18n] = useState(() => {
    const instance = createInstance();
    void instance.init({
      resources,
      lng: 'en',
      fallbackLng: 'en',
      initAsync: false,
      interpolation: { escapeValue: false },
      react: { useSuspense: false },
    });
    return instance;
  });
  const { t } = useTranslation(undefined, { i18n });
  const initialTheme = (appTheme ?? 'system') as 'system' | 'light' | 'dark';
  const initialPreferences = { ...defaults, theme: initialTheme };
  const [mounted, setMounted] = useState(false);
  const [preferences, setPreferences] = useState(initialPreferences);
  const [systemReducedMotion, setSystemReducedMotion] = useState(false);
  useEffect(() => {
    setMounted(true);
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setSystemReducedMotion(motion.matches);
    };
    sync();
    motion.addEventListener('change', sync);
    return () => {
      motion.removeEventListener('change', sync);
    };
  }, []);
  useEffect(() => {
    void i18n.changeLanguage(preferences.language);
  }, [i18n, preferences.language]);
  const [draft, setDraft] = useState(initialPreferences);
  const [message, setMessage] = useState('');
  const dirty = (Object.keys(defaults) as Array<keyof typeof defaults>).some(
    (key) => preferences[key] !== draft[key],
  );
  const feedbackText =
    message || dirty
      ? `${message ? t(message) : t('unsaved')} ${t(dirty ? 'statusHelp' : 'savedHelp')}`
      : '';
  return (
    <div lang={preferences.language} className="w-full">
      <Card aria-labelledby={`${id}-title`} className="max-w-xl mx-auto">
        <form
          className="contents"
          onSubmit={(event) => {
            event.preventDefault();
            setPreferences({ ...draft });
            setTheme(draft.theme);
            setMessage('saved');
          }}
          onReset={() => {
            setDraft({ ...defaults });
            setMessage('restored');
          }}
        >
          <CardHeader>
            <CardHeaderText>
              <CardTitle
                as="h2"
                id={`${id}-title`}
                className="flex max-w-none items-center gap-2.5"
              >
                <DvSwatch aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
                {t('appearance')}
              </CardTitle>
              <CardDescription>{t('intro')}</CardDescription>
            </CardHeaderText>
          </CardHeader>
          <CardContent className="pt-0">
            <List
              variant="plain"
              className="gap-0 p-0 [--surface-padding:1.3rem] md:[--surface-padding:1.5rem]"
            >
              <ListItems divided>
                <ListItem className="flex-col items-stretch gap-3 md:flex-row md:items-center">
                  <ListItemContent>
                    <ListItemTitle id={`${id}-language`}>{t('language')}</ListItemTitle>
                    <ListItemDescription>{t('languageHelp')}</ListItemDescription>
                  </ListItemContent>
                  <ListItemAction className="w-full md:w-auto">
                    <Select
                      items={languages}
                      name="language"
                      value={draft.language}
                      onValueChange={(value) => {
                        if (value) setDraft((current) => ({ ...current, language: value }));
                      }}
                    >
                      <SelectTrigger aria-labelledby={`${id}-language`} className="w-full md:w-40">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent mobileTitle={t('language')} alignItemWithTrigger={false}>
                        {languages.map((language) => (
                          <SelectItem key={language.value} value={language.value}>
                            <SelectItemText>{language.label}</SelectItemText>
                            <SelectItemIndicator />
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </ListItemAction>
                </ListItem>
                <ListItem className="flex-col items-stretch gap-0 py-5">
                  <ListItemContent>
                    <ListItemTitle id={`${id}-theme`}>{t('theme')}</ListItemTitle>
                    <ListItemDescription>{t('themeHelp')}</ListItemDescription>
                  </ListItemContent>
                  <RadioGroup
                    name={`${id}-theme`}
                    aria-labelledby={`${id}-theme`}
                    value={mounted ? draft.theme : null}
                    onValueChange={(value) => {
                      if (value) setDraft((current) => ({ ...current, theme: value }));
                    }}
                    className="mt-2 grid grid-cols-3 gap-2"
                  >
                    {(['system', 'light', 'dark'] as const).map((theme) => (
                      <ThemePreviewOption
                        key={theme}
                        value={theme}
                        preview={theme}
                        label={t(theme)}
                      />
                    ))}
                  </RadioGroup>
                </ListItem>
                <ListItem className="flex-wrap items-start gap-4 py-5">
                  <ListItemContent>
                    <ListItemTitle id={`${id}-accent`}>{t('accent')}</ListItemTitle>
                    <ListItemDescription>{t('accentHelp')}</ListItemDescription>
                  </ListItemContent>
                  <ListItemAction className="w-full md:w-auto">
                    <RadioGroup
                      name={`${id}-accent`}
                      aria-labelledby={`${id}-accent`}
                      value={draft.accent}
                      onValueChange={(value) => {
                        if (value) setDraft((current) => ({ ...current, accent: value }));
                      }}
                      className="flex flex-wrap"
                    >
                      {accents.map((accent) => (
                        <AccentColorOption
                          key={accent.value}
                          value={accent.value}
                          color={accent.color}
                          label={t(accent.value)}
                        />
                      ))}
                    </RadioGroup>
                  </ListItemAction>
                </ListItem>
                {toggles.map(({ key, icon: Icon }) => (
                  <ListItem key={key} className="py-3">
                    <ListItemMedia className="size-9 border-0 bg-transparent text-muted-foreground shadow-none">
                      <Icon aria-hidden="true" className="size-4" />
                    </ListItemMedia>
                    <ListItemContent>
                      <Label
                        htmlFor={`${id}-${key}`}
                        className="cursor-pointer text-sm font-medium text-foreground"
                      >
                        {t(key)}
                      </Label>
                    </ListItemContent>
                    <ListItemAction>
                      <Switch
                        id={`${id}-${key}`}
                        name={key}
                        size="sm"
                        checked={key === 'reduceMotion' && systemReducedMotion ? true : draft[key]}
                        disabled={key === 'reduceMotion' && systemReducedMotion}
                        onCheckedChange={(checked) =>
                          setDraft((current) => ({ ...current, [key]: checked }))
                        }
                      >
                        <SwitchThumb />
                      </Switch>
                    </ListItemAction>
                  </ListItem>
                ))}
              </ListItems>
            </List>
          </CardContent>
          <CardFooter className="flex-col items-stretch gap-3 pt-4">
            <div className="flex w-full flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <Button type="reset" variant="ghost">
                {t('reset')}
              </Button>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  disabled={!dirty}
                  onClick={() => {
                    setDraft({ ...preferences });
                    setMessage('discarded');
                  }}
                >
                  {t('cancel')}
                </Button>
                <Button type="submit" className="flex-1" disabled={!dirty}>
                  {t('save')}
                </Button>
              </div>
            </div>
            {systemReducedMotion ? (
              <p className="m-0 w-full text-xs text-muted-foreground">{t('systemMotion')}</p>
            ) : null}
            {feedbackText ? (
              <Alert
                key={feedbackText}
                tone="info"
                variant="soft"
                size="sm"
                duration={4000}
                role="status"
              >
                <AlertIcon />
                <AlertContent>
                  <AlertTitle>{feedbackText}</AlertTitle>
                </AlertContent>
              </Alert>
            ) : null}
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}

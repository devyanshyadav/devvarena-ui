'use client';

import { useState } from 'react';
import type { CodeBlockThemes } from '@/components/library/code-block';
import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockTitle,
} from '@/components/library/code-block';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectTrigger,
  SelectValue,
} from '@/components/library/select';

const palettes = [
  { value: 'github', label: 'GitHub', light: 'github-light', dark: 'github-dark' },
  {
    value: 'contrast',
    label: 'GitHub High Contrast',
    light: 'github-light-high-contrast',
    dark: 'github-dark-high-contrast',
  },
  { value: 'vitesse', label: 'Vitesse', light: 'vitesse-light', dark: 'vitesse-dark' },
  { value: 'catppuccin', label: 'Catppuccin', light: 'catppuccin-latte', dark: 'catppuccin-mocha' },
  { value: 'rose-pine', label: 'Rosé Pine', light: 'rose-pine-dawn', dark: 'rose-pine' },
  {
    value: 'gruvbox',
    label: 'Gruvbox',
    light: 'gruvbox-light-medium',
    dark: 'gruvbox-dark-medium',
  },
  { value: 'everforest', label: 'Everforest', light: 'everforest-light', dark: 'everforest-dark' },
  { value: 'ayu', label: 'Ayu', light: 'ayu-light', dark: 'ayu-dark' },
  { value: 'kanagawa', label: 'Kanagawa', light: 'kanagawa-lotus', dark: 'kanagawa-wave' },
  {
    value: 'material',
    label: 'Material',
    light: 'material-theme-lighter',
    dark: 'material-theme-palenight',
  },
  { value: 'night-owl', label: 'Night Owl', light: 'night-owl-light', dark: 'night-owl' },
  { value: 'one', label: 'One', light: 'one-light', dark: 'one-dark-pro' },
  { value: 'solarized', label: 'Solarized', light: 'solarized-light', dark: 'solarized-dark' },
  { value: 'minimal', label: 'Minimal', light: 'min-light', dark: 'min-dark' },
] satisfies (CodeBlockThemes & { value: string; label: string })[];

export function CodeBlockThemesDemo() {
  const [palette, setPalette] = useState('vitesse');
  const selected = palettes.find((item) => item.value === palette) ?? palettes[0];
  const code = `type Project = { name: string; active: boolean };

function activeProjects(projects: Project[]) {
  return projects.filter(project => project.active);
}`;
  return (
    <CodeBlock className="max-w-2xl">
      <CodeBlockHeader>
        <CodeBlockTitle>projects.ts</CodeBlockTitle>
        <div className="w-full min-w-0 sm:w-48">
          <Select
            items={palettes}
            size="sm"
            value={palette}
            onValueChange={(value) => {
              if (value) setPalette(value);
            }}
          >
            <SelectTrigger aria-label="Syntax theme">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false} align="end" mobileTitle="Syntax theme">
              {palettes.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  <SelectItemText>{item.label}</SelectItemText>
                  <SelectItemIndicator />
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <CodeBlockCopyButton code={code} />
      </CodeBlockHeader>
      <CodeBlockContent code={code} language="typescript" themes={selected} />
      <CodeBlockFooter>
        {selected.label} syntax · follows your app’s light/dark mode.
      </CodeBlockFooter>
    </CodeBlock>
  );
}

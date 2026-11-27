import { type CSSProperties, useEffect, useState } from 'react';
import type { BundledLanguage, BundledTheme, DecorationItem } from 'shiki';

type CodeBlockThemes = Readonly<{ light: BundledTheme; dark: BundledTheme }>;
const defaultThemes: CodeBlockThemes = { light: 'github-light', dark: 'github-dark' };

type CodeBlockDecoration = Pick<DecorationItem, 'start' | 'end'>;
const noDecorations: readonly CodeBlockDecoration[] = [];

type CodeLine = {
  tokens: { content: string; offset: number; htmlStyle: CSSProperties; emphasized?: boolean }[];
  change: 'added' | 'removed' | 'unchanged';
  highlighted?: boolean;
  focused?: boolean;
  level?: 'error' | 'warning' | 'info';
};

type HighlightResult = {
  source: string;
  language: string;
  decorations: string;
  themes: string;
  lines: CodeLine[];
};

type TokenNode = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: TokenNode[];
};

function nodeClasses(node: TokenNode) {
  const value = node.properties?.className ?? node.properties?.class ?? '';
  return Array.isArray(value) ? value : String(value).split(' ');
}

// Convert Shiki's generated tree into escaped React tokens, never raw HTML.
function lineTokens(
  node: TokenNode,
  output: CodeLine['tokens'] = [],
  inherited: CSSProperties = {},
  emphasized = false,
) {
  const style = { ...inherited };
  const marked = emphasized || nodeClasses(node).includes('highlighted-word');
  for (const declaration of String(node.properties?.style ?? '').split(';')) {
    const colon = declaration.indexOf(':');
    if (colon < 0) continue;
    const key = declaration.slice(0, colon).trim();
    const value = declaration.slice(colon + 1).trim();
    if (key === '--shiki-light' || key === '--shiki-dark') Object.assign(style, { [key]: value });
    if (key === 'font-style') style.fontStyle = value;
    if (key === 'font-weight') style.fontWeight = value;
    if (key === 'text-decoration') style.textDecoration = value;
  }
  if (node.type === 'text')
    output.push({
      content: node.value ?? '',
      offset: output.length,
      htmlStyle: style,
      emphasized: marked || undefined,
    });
  for (const child of node.children ?? []) lineTokens(child, output, style, marked);
  return output;
}

function plainCodeLines(code: string): CodeLine[] {
  return code.split('\n').map((content) => ({
    tokens: [{ content, offset: 0, htmlStyle: {} }],
    change: 'unchanged',
  }));
}

// One lazy engine and two themes; language grammars load only when requested.
let highlighter: Promise<import('shiki/core').HighlighterCore> | undefined;
function getCodeHighlighter() {
  if (!highlighter) {
    highlighter = Promise.all([
      import('shiki/core'),
      import('shiki/engine/oniguruma'),
      import('shiki/themes/github-light.mjs'),
      import('shiki/themes/github-dark.mjs'),
    ])
      .then(([core, engine, light, dark]) =>
        core.createHighlighterCore({
          themes: [light.default, dark.default],
          langs: [],
          engine: engine.createOnigurumaEngine(import('shiki/wasm')),
        }),
      )
      .catch((error) => {
        highlighter = undefined;
        throw error;
      });
  }
  return highlighter;
}

// Share in-flight work and reuse immutable results. Large documents aren't retained.
const highlightCache = new Map<string, Promise<HighlightResult>>();

/** Preload highlighting on intent if needed; also shared by every display. */
function highlightCodeBlock(
  code: string,
  language: BundledLanguage | 'text' = 'text',
  decorations: readonly CodeBlockDecoration[] = noDecorations,
  themes: CodeBlockThemes = defaultThemes,
): Promise<HighlightResult> {
  const decorationKey = JSON.stringify(decorations);
  const { light, dark } = themes;
  const themeKey = JSON.stringify([light, dark]);
  const key = `${language}:${themeKey}:${decorationKey}:${code}`;
  const existing = highlightCache.get(key);
  if (existing) return existing;
  const pending = (async (): Promise<HighlightResult> => {
    if (language === 'text' && decorations.length === 0)
      return {
        source: code,
        language,
        decorations: decorationKey,
        themes: themeKey,
        lines: plainCodeLines(code),
      };
    const engine = await getCodeHighlighter();
    if (language !== 'text') {
      const { bundledLanguages } = await import('shiki/langs');
      const load = bundledLanguages[language];
      if (!load) throw new Error(`Unsupported code language: ${language}`);
      if (!engine.getLoadedLanguages().includes(language)) await engine.loadLanguage(await load());
    }
    const loadedThemes = new Set(engine.getLoadedThemes());
    const missingThemes = [...new Set([light, dark])].filter((name) => !loadedThemes.has(name));
    if (missingThemes.length) {
      const { bundledThemes } = await import('shiki/themes');
      await Promise.all(
        missingThemes.map(async (name) => {
          const load = bundledThemes[name];
          if (!load) throw new Error(`Unsupported code theme: ${name}`);
          await engine.loadTheme(await load());
        }),
      );
    }
    const hasNotation = language !== 'text' && /\[!code\s/.test(code);
    const notation = hasNotation ? await import('@shikijs/transformers') : null;
    const transformers = notation
      ? [
          notation.transformerNotationDiff(),
          notation.transformerNotationHighlight(),
          notation.transformerNotationFocus(),
          notation.transformerNotationErrorLevel(),
          notation.transformerNotationWordHighlight(),
        ]
      : [];
    const tree = engine.codeToHast(code, {
      lang: language,
      themes: { light, dark },
      defaultColor: false,
      transformers,
      decorations: decorations.map((range) => ({
        ...range,
        properties: { class: 'highlighted-word' },
      })),
    });
    const pre = tree.children.find((node) => node.type === 'element' && node.tagName === 'pre');
    const content =
      pre?.type === 'element'
        ? pre.children.find((node) => node.type === 'element' && node.tagName === 'code')
        : undefined;
    const lines: CodeLine[] = [];
    if (content?.type === 'element')
      for (const node of content.children) {
        if (node.type !== 'element') continue;
        const classes = nodeClasses(node);
        lines.push({
          tokens: lineTokens(node),
          highlighted: classes.includes('highlighted') || undefined,
          focused: classes.includes('focused') || undefined,
          level: classes.includes('error')
            ? 'error'
            : classes.includes('warning')
              ? 'warning'
              : classes.includes('info')
                ? 'info'
                : undefined,
          change: classes.includes('add')
            ? 'added'
            : classes.includes('remove')
              ? 'removed'
              : 'unchanged',
        });
      }
    return { source: code, language, decorations: decorationKey, themes: themeKey, lines };
  })();
  if (code.length <= 32768) {
    if (highlightCache.size >= 16) {
      const oldest = highlightCache.keys().next().value;
      if (oldest !== undefined) highlightCache.delete(oldest);
    }
    highlightCache.set(key, pending);
    pending.catch(() => {
      if (highlightCache.get(key) === pending) highlightCache.delete(key);
    });
  }
  return pending;
}

function useCodeHighlight(
  code: string,
  language: BundledLanguage | 'text',
  decorations: readonly CodeBlockDecoration[],
  animate: boolean,
  themes: CodeBlockThemes,
) {
  const decorationKey = JSON.stringify(decorations);
  const { light, dark } = themes;
  const themeKey = JSON.stringify([light, dark]);
  const [result, setResult] = useState<HighlightResult | null>(null);
  useEffect(() => {
    if (language === 'text' && decorationKey === '[]' && !animate) return;
    let active = true;
    highlightCodeBlock(code, language, JSON.parse(decorationKey) as CodeBlockDecoration[], {
      light,
      dark,
    })
      .then((next) => {
        if (active) setResult(next);
      })
      .catch(() => {
        if (active)
          setResult({
            source: code,
            language,
            decorations: decorationKey,
            themes: JSON.stringify([light, dark]),
            lines: plainCodeLines(code),
          });
      });
    return () => {
      active = false;
    };
  }, [code, language, decorationKey, animate, light, dark]);
  return result?.source === code &&
    result.language === language &&
    result.decorations === decorationKey &&
    result.themes === themeKey
    ? result
    : null;
}

export type { CodeBlockDecoration, CodeBlockThemes, CodeLine, HighlightResult };
export { defaultThemes, highlightCodeBlock, noDecorations, plainCodeLines, useCodeHighlight };

import { describe, expect, test } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  CodeBlockContent,
  CodeBlockDisclosure,
  highlightCodeBlock,
} from '../src/components/library/code-block';

describe('code block initial markup', () => {
  test('source remains readable and escaped before highlighting loads', () => {
    const html = renderToStaticMarkup(
      <CodeBlockContent code={'<script>alert("x")</script>'} language="text" />,
    );
    expect(html).not.toContain('<script>');
    expect(html).toContain('&lt;script&gt;');
    expect(html).toContain('aria-label="text code"');
  });
  test('line offsets include blank lines and persistent highlights', () => {
    const html = renderToStaticMarkup(
      <CodeBlockContent code={'one\n\nthree'} startLine={24} highlightedLines={[26]} />,
    );
    expect(html).toContain('data-line="24"');
    expect(html).toContain('data-line="25"');
    expect(html).toContain('data-line="26" data-change="unchanged" data-highlighted="true"');
    expect((html.match(/data-highlighted="true"/g) ?? []).length).toBe(1);
  });
  test('invalid line offset falls back to one and numbering can be omitted', () => {
    const html = renderToStaticMarkup(
      <CodeBlockContent code="hello" lineNumbers={false} startLine={NaN} wrap />,
    );
    expect(html).toContain('data-line="1"');
    expect(html).not.toContain('--code-gutter');
    expect(html).toContain('hello');
  });
  test('SDK disclosure is closed by default and supports an initial open state', () => {
    const html = renderToStaticMarkup(
      <CodeBlockDisclosure summary="Show output">
        <p>Output</p>
      </CodeBlockDisclosure>,
    );
    expect(html).toContain('data-slot="collapsible-trigger"');
    expect(html).toContain('aria-expanded="false"');
    expect(html).not.toContain('<p>Output</p>');

    const expanded = renderToStaticMarkup(
      <CodeBlockDisclosure defaultOpen summary="Show output">
        <p>Output</p>
      </CodeBlockDisclosure>,
    );
    expect(expanded).toContain('aria-expanded="true"');
    expect(expanded).toContain('<p>Output</p>');
  });
});

describe('shared Shiki work', () => {
  test('deduplicates concurrent and repeated highlighting', async () => {
    const first = highlightCodeBlock('const answer = 42;', 'typescript');
    expect(highlightCodeBlock('const answer = 42;', 'typescript')).toBe(first);
    const result = await first;
    expect(result.lines.length).toBe(1);
    expect(
      result.lines
        .flatMap((line) => line.tokens)
        .some((token) => token.htmlStyle?.['--shiki-light']),
    ).toBe(true);
    expect(
      result.lines
        .flatMap((line) => line.tokens)
        .some((token) => token.htmlStyle?.['--shiki-dark']),
    ).toBe(true);
    expect(highlightCodeBlock('const answer = 42;', 'typescript')).toBe(first);
  });
  test('notation transformer strips comments and marks actual annotated lines', async () => {
    const result = await highlightCodeBlock(
      'const keep = 1;\nconst old = 2; // [!code --]\nconst next = 3; // [!code ++]\nconst end = 5;',
      'typescript',
    );
    expect(result.lines.filter((line) => line.change === 'removed').length).toBe(1);
    expect(result.lines.filter((line) => line.change === 'added').length).toBe(1);
    expect(result.lines.filter((line) => line.change === 'unchanged').length).toBe(2);
    expect(
      result.lines
        .flatMap((line) => line.tokens)
        .map((token) => token.content)
        .join(''),
    ).not.toContain('[!code');
  });
  test('live diff example uses content directly and resolves every displayed marker', async () => {
    const { CodeBlockDiffDemo } = await import(
      '../src/components/library/code-block/examples/diff-demo'
    );
    const example = CodeBlockDiffDemo();
    const content = example.props.children.find((child) => child.type === CodeBlockContent);
    expect(content).toBeDefined();
    const result = await highlightCodeBlock(content.props.code, content.props.language);
    expect(result.lines.map((line) => line.change)).toEqual([
      'unchanged',
      'removed',
      'added',
      'added',
      'unchanged',
    ]);
    const displayed = result.lines
      .flatMap((line) => line.tokens)
      .map((token) => token.content)
      .join('\n');
    expect(displayed).not.toContain('[!code');
    expect(displayed).toContain('displayName');
  });
  test('plain source has no artificial diff markers', async () => {
    const result = await highlightCodeBlock('const one = 1;\nconst two = 2;', 'typescript');
    expect(result.lines.every((line) => line.change === 'unchanged')).toBe(true);
  });
  test('cache evicts old snippets rather than retaining every edit', async () => {
    const first = highlightCodeBlock('evict-me', 'text');
    await first;
    await Promise.all(
      Array.from({ length: 17 }, (_, i) => highlightCodeBlock(`cache-test-${i}`, 'text')),
    );
    expect(highlightCodeBlock('evict-me', 'text')).not.toBe(first);
  });
});

describe('guided reading annotations', () => {
  test('diagnostics mark severity and remove their comments', async () => {
    const result = await highlightCodeBlock(
      'const a = 1; // [!code warning]\nconst b = 2; // [!code error]\nconst c = 3; // [!code info]',
      'typescript',
    );
    expect(result.lines.map((line) => line.level)).toEqual(['warning', 'error', 'info']);
    expect(
      result.lines
        .flatMap((line) => line.tokens)
        .map((token) => token.content)
        .join(''),
    ).not.toContain('[!code');
  });
  test('focus and highlight ranges preserve surrounding source', async () => {
    const result = await highlightCodeBlock(
      'const before = 0;\n// [!code focus:2]\n// [!code highlight:2]\nconst a = 1;\nconst b = 2;\nconst after = 3;',
      'typescript',
    );
    expect(result.lines.filter((line) => line.focused)).toHaveLength(2);
    expect(result.lines.filter((line) => line.highlighted)).toHaveLength(2);
    expect(
      result.lines
        .flatMap((line) => line.tokens)
        .map((token) => token.content)
        .join(''),
    ).toContain('after');
  });
  test('word emphasis retains nested syntax colors', async () => {
    const result = await highlightCodeBlock(
      '// [!code word:project]\nconst project = "studio";\nconsole.log(project);',
      'typescript',
    );
    const words = result.lines.flatMap((line) => line.tokens).filter((token) => token.emphasized);
    expect(words.length).toBeGreaterThan(0);
    expect(words.map((token) => token.content).join('')).toContain('project');
    expect(
      words.every((token) => token.htmlStyle['--shiki-light'] && token.htmlStyle['--shiki-dark']),
    ).toBe(true);
  });
  test('notation inside a string stays literal', async () => {
    const result = await highlightCodeBlock('const literal = "[!code warning]";', 'typescript');
    expect(result.lines[0].level).toBeUndefined();
    expect(result.lines[0].tokens.map((token) => token.content).join('')).toContain(
      '[!code warning]',
    );
  });
});

describe('precise decorations', () => {
  test('emphasizes only the selected characters and preserves source', async () => {
    const code = 'const timeout = 5000;';
    const result = await highlightCodeBlock(code, 'typescript', [{ start: 16, end: 20 }]);
    const tokens = result.lines.flatMap((line) => line.tokens);
    expect(
      tokens
        .filter((token) => token.emphasized)
        .map((token) => token.content)
        .join(''),
    ).toBe('5000');
    expect(tokens.map((token) => token.content).join('')).toBe(code);
  });
  test('supports zero-based positions and plain-text ranges', async () => {
    const result = await highlightCodeBlock('one\ntwo three', 'text', [
      { start: { line: 1, character: 4 }, end: { line: 1, character: 9 } },
    ]);
    expect(result.lines[0].tokens.some((token) => token.emphasized)).toBe(false);
    expect(
      result.lines[1].tokens
        .filter((token) => token.emphasized)
        .map((token) => token.content)
        .join(''),
    ).toBe('three');
  });
  test('cache distinguishes ranges but reuses structurally identical ranges', async () => {
    const code = 'const cache = 1;';
    const first = highlightCodeBlock(code, 'typescript', [{ start: 6, end: 11 }]);
    expect(highlightCodeBlock(code, 'typescript', [{ start: 6, end: 11 }])).toBe(first);
    const plain = await highlightCodeBlock(code, 'typescript');
    expect(plain.lines.flatMap((line) => line.tokens).some((token) => token.emphasized)).toBe(
      false,
    );
    await first;
  });
});

describe('optional animation', () => {
  test('initial animated source remains readable without leaking animation props', () => {
    const html = renderToStaticMarkup(
      <CodeBlockContent code={'const value = "<safe>";'} language="typescript" animate />,
    );
    expect(html).toContain('&lt;safe&gt;');
    expect(html).not.toContain('animate="');
    expect(html).toContain('aria-label="typescript code"');
  });
  test('reading features retain their renderer when animation is enabled', () => {
    const html = renderToStaticMarkup(
      <CodeBlockContent code={'one\ntwo'} animate startLine={9} highlightedLines={[10]} />,
    );
    expect(html).toContain('data-line="9"');
    expect(html).toContain('data-line="10" data-change="unchanged" data-highlighted="true"');
  });
});

describe('review regressions', () => {
  test('plain highlighting preserves empty and trailing lines without syntax styles', async () => {
    const result = await highlightCodeBlock('first\n\nlast\n', 'text');
    expect(result.lines.map((line) => line.tokens.map((token) => token.content).join(''))).toEqual([
      'first',
      '',
      'last',
      '',
    ]);
    expect(
      result.lines
        .flatMap((line) => line.tokens)
        .every((token) => Object.keys(token.htmlStyle).length === 0),
    ).toBe(true);
  });
  test('unsupported language failures are evicted and do not poison the shared engine', async () => {
    const first = highlightCodeBlock('const recovery = true;', 'invalid-language');
    await expect(first).rejects.toThrow('Unsupported code language');
    const second = highlightCodeBlock('const recovery = true;', 'invalid-language');
    expect(second).not.toBe(first);
    await expect(second).rejects.toThrow('Unsupported code language');
    const valid = await highlightCodeBlock('const recovery = true;', 'ts');
    expect(valid.lines[0].tokens.map((token) => token.content).join('')).toBe(
      'const recovery = true;',
    );
  });
  test('different grammars can load concurrently and retain their own source', async () => {
    const cases = [
      ['const value: number = 1;', 'typescript'],
      ['print("hello")', 'python'],
      ['<button>Open</button>', 'html'],
    ];
    const results = await Promise.all(
      cases.map(([code, language]) => highlightCodeBlock(code, language)),
    );
    expect(
      results.map((result) =>
        result.lines
          .flatMap((line) => line.tokens)
          .map((token) => token.content)
          .join(''),
      ),
    ).toEqual(cases.map(([code]) => code));
  });
  test('native disclosure and viewport attributes remain consumer owned', () => {
    const disclosure = renderToStaticMarkup(
      <CodeBlockDisclosure title="Details" open summary="Source">
        Code
      </CodeBlockDisclosure>,
    );
    expect(disclosure).toContain('title="Details"');
    expect(disclosure).toContain('open=""');
    const viewport = renderToStaticMarkup(
      <CodeBlockContent code="hello" dir="rtl" tabIndex={-1} aria-label="Custom source" />,
    );
    expect(viewport).toContain('dir="rtl"');
    expect(viewport).toContain('tabindex="-1"');
    expect(viewport).toContain('aria-label="Custom source"');
  });
});

describe('syntax theme pairs', () => {
  test('custom palettes retain both modes and do not share default cached results', async () => {
    const code = 'const themeColor = "studio";';
    const defaults = await highlightCodeBlock(code, 'typescript');
    const custom = await highlightCodeBlock(code, 'typescript', [], {
      light: 'vitesse-light',
      dark: 'vitesse-dark',
    });
    expect(custom).not.toBe(defaults);
    const colors = (result) =>
      result.lines.flatMap((line) => line.tokens).map((token) => token.htmlStyle);
    expect(colors(custom)).not.toEqual(colors(defaults));
    expect(colors(custom).every((style) => style['--shiki-light'] && style['--shiki-dark'])).toBe(
      true,
    );
    expect(
      custom.lines
        .flatMap((line) => line.tokens)
        .map((token) => token.content)
        .join(''),
    ).toBe(code);
  });
  test('equivalent pairs deduplicate independent of object identity or property order', async () => {
    const first = highlightCodeBlock('let palette = 1;', 'typescript', [], {
      light: 'vitesse-light',
      dark: 'vitesse-dark',
    });
    expect(
      highlightCodeBlock('let palette = 1;', 'typescript', [], {
        dark: 'vitesse-dark',
        light: 'vitesse-light',
      }),
    ).toBe(first);
    await first;
  });
  test('invalid themes reject cleanly and leave the default renderer usable', async () => {
    await expect(
      highlightCodeBlock('const valid = true;', 'typescript', [], {
        light: 'invalid-theme',
        dark: 'github-dark',
      }),
    ).rejects.toThrow('Unsupported code theme');
    const result = await highlightCodeBlock('const valid = true;', 'typescript');
    expect(result.lines).toHaveLength(1);
  });
});

describe('collapsed code preview', () => {
  test('starts collapsed with an associated keyboard button and keeps source once', () => {
    const html = renderToStaticMarkup(
      <CodeBlockContent code={'first\nsecond\nunique-last-line'} collapsedLines={2} />,
    );
    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain('Show more');
    expect(html.match(/unique-last-line/g)).toHaveLength(1);
    const controls = html.match(/aria-controls="([^"]+)"/)[1];
    expect(html).toContain(`id="${controls}"`);
    expect(html).not.toContain('collapsedLines=');
  });
  test('short snippets do not expose a redundant expansion control', () => {
    const html = renderToStaticMarkup(<CodeBlockContent code="hello" collapsedLines={8} />);
    expect(html).not.toContain('Show more');
    expect(html).not.toContain('aria-expanded');
  });
  test.each([0, -2, NaN, Infinity])(
    'invalid preview count %s leaves ordinary code intact',
    (collapsedLines) => {
      const html = renderToStaticMarkup(
        <CodeBlockContent code={'first\nlast'} collapsedLines={collapsedLines} />,
      );
      expect(html).toContain('last');
      expect(html).not.toContain('aria-expanded');
    },
  );
});

'use client';

import '@shikijs/magic-move/style.css';
import { syncTokenKeys, toKeyedTokens } from '@shikijs/magic-move/core';
import { ShikiMagicMoveRenderer } from '@shikijs/magic-move/react';
import { type CSSProperties, useState } from 'react';
import { cn } from '@/lib/utils';

type CodeLine = {
  tokens: { content: string; offset: number; htmlStyle: CSSProperties; emphasized?: boolean }[];
};

type HighlightResult = {
  language: string;
  themes: string;
  lines: CodeLine[];
};

function compile(result: HighlightResult, lineNumbers: boolean) {
  let offset = 0;
  const source = result.lines
    .map((line) => line.tokens.map((token) => token.content).join(''))
    .join('\n');
  const tokens = result.lines.map((line) => {
    const row = line.tokens.map((token) => {
      const next = {
        content: token.content,
        offset,
        htmlStyle: Object.fromEntries(
          Object.entries(token.htmlStyle)
            .filter(([key]) => key.startsWith('--'))
            .map(([key, value]) => [key, String(value)]),
        ),
        htmlClass: cn(
          token.htmlStyle.fontStyle === 'italic' && 'italic',
          (token.htmlStyle.fontWeight === 'bold' || token.htmlStyle.fontWeight === '700') &&
            'font-bold',
          token.htmlStyle.textDecoration === 'underline' && 'underline',
        ),
      };
      offset += token.content.length;
      return next;
    });
    offset += 1;
    return row;
  });
  return toKeyedTokens(source, tokens, `${result.language}:${result.themes}`, lineNumbers);
}

export default function AnimatedCodeView({
  result,
  code,
  lineNumbers,
}: {
  result: HighlightResult | null;
  code: string;
  lineNumbers: boolean;
}) {
  const [frame, setFrame] = useState(() =>
    result
      ? {
          result,
          lineNumbers,
          tokens: compile(result, lineNumbers),
        }
      : null,
  );
  // Preserve the previous frame during async highlighting; never remount between steps.
  if (result && (result !== frame?.result || lineNumbers !== frame.lineNumbers)) {
    const next = compile(result, lineNumbers);
    setFrame({
      result,
      lineNumbers,
      tokens: frame ? syncTokenKeys(frame.tokens, next).to : next,
    });
  }
  return (
    <div className="px-3 motion-reduce:[&_*]:transition-none! motion-reduce:[&_*]:delay-0! [&_.shiki-magic-move-item]:text-(--shiki-light) dark:[&_.shiki-magic-move-item]:text-(--shiki-dark)">
      <div aria-hidden="true">
        {frame ? (
          <ShikiMagicMoveRenderer
            tokens={frame.tokens}
            options={{
              duration: 450,
              stagger: 0,
              containerStyle: false,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="m-0 font-[inherit] leading-[inherit]"
          />
        ) : (
          <pre className="m-0 font-[inherit]">
            <code>{code}</code>
          </pre>
        )}
      </div>
      <span className="sr-only">{code}</span>
    </div>
  );
}

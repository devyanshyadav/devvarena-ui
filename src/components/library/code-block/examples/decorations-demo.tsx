import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockTitle,
} from '@/components/library/code-block';

export function CodeBlockDecorationsDemo() {
  const code = 'const timeout = 5000;\nconnect({ timeout });';
  return (
    <CodeBlock className="max-w-2xl">
      <CodeBlockHeader>
        <CodeBlockTitle>connection.ts</CodeBlockTitle>
        <span>Precise emphasis</span>
      </CodeBlockHeader>
      <CodeBlockContent
        code={code}
        language="typescript"
        decorations={[{ start: { line: 0, character: 16 }, end: { line: 0, character: 20 } }]}
      />
    </CodeBlock>
  );
}

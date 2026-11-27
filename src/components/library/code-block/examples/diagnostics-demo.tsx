import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockTitle,
} from '@/components/library/code-block';

export function CodeBlockDiagnosticsDemo() {
  const code = `const retries = 3;
const apiKey = ""; // [!code warning]
const project = undefined; // [!code error]
console.info("Using the local workspace"); // [!code info]

connect({ apiKey, retries });`;
  return (
    <CodeBlock className="max-w-2xl">
      <CodeBlockHeader>
        <CodeBlockTitle>connection.ts</CodeBlockTitle>
        <span>Review notes</span>
      </CodeBlockHeader>
      <CodeBlockContent code={code} language="typescript" />
      <CodeBlockFooter>
        <span>Author-marked guidance · not compiler diagnostics</span>
      </CodeBlockFooter>
    </CodeBlock>
  );
}

import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from '@/components/library/code-block';

export function CodeBlockWrapDemo() {
  const code = `const response = await fetch("/api/projects", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: "A little room for ideas", visibility: "private" }) });

if (!response.ok) throw new Error("Could not create project");
const project = await response.json();`;
  return (
    <CodeBlock className="max-w-xl">
      <CodeBlockHeader>
        <CodeBlockTitle>create-project.ts</CodeBlockTitle>
        <CodeBlockCopyButton code={code} />
      </CodeBlockHeader>
      <CodeBlockContent
        language="typescript"
        code={code}
        wrap
        startLine={24}
        highlightedLines={[26]}
      />
    </CodeBlock>
  );
}

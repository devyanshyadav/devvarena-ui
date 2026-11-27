import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockTitle,
} from '@/components/library/code-block';

export function CodeBlockFocusDemo() {
  const code = `async function loadProject(id: string) {
  const response = await fetch(\`/api/projects/\${id}\`);

  // [!code focus:2]
  if (!response.ok) throw new Error("Project unavailable");
  return response.json();
}

loadProject("studio");`;
  return (
    <CodeBlock className="max-w-2xl">
      <CodeBlockHeader>
        <CodeBlockTitle>load-project.ts</CodeBlockTitle>
        <span>Focus</span>
      </CodeBlockHeader>
      <CodeBlockContent code={code} language="typescript" />
      <CodeBlockFooter>
        <span>Hover a blurred line to inspect it · keyboard focus reveals all</span>
      </CodeBlockFooter>
    </CodeBlock>
  );
}

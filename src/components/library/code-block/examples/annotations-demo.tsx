import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockTitle,
} from '@/components/library/code-block';

export function CodeBlockAnnotationsDemo() {
  const code = `// [!code word:project]
const project = { name: "Studio", members: 4 };

// [!code highlight:2]
const label = project.name;
const count = project.members;

console.log(label, count);`;
  return (
    <CodeBlock className="max-w-2xl">
      <CodeBlockHeader>
        <CodeBlockTitle>project.ts</CodeBlockTitle>
        <span>Annotated source</span>
      </CodeBlockHeader>
      <CodeBlockContent code={code} language="typescript" />
      <CodeBlockFooter>
        <span>Word emphasis and line ranges share Shiki notation</span>
      </CodeBlockFooter>
    </CodeBlock>
  );
}

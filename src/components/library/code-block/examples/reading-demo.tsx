import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from '@/components/library/code-block';

export function CodeBlockReadingDemo() {
  const code =
    'function loadProjects() {\n  return projects.map(project => {\n    return { name: project.name, active: true };\n  });\n}';
  return (
    <CodeBlock className="max-w-2xl">
      <CodeBlockHeader>
        <CodeBlockTitle>projects.ts</CodeBlockTitle>
        <CodeBlockCopyButton code={code} />
      </CodeBlockHeader>
      <CodeBlockContent code={code} language="typescript" indentGuides showWhitespace />
    </CodeBlock>
  );
}

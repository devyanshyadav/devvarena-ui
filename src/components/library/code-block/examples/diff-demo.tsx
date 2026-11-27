import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockTitle,
} from '@/components/library/code-block';

export function CodeBlockDiffDemo() {
  const code = `export function greet(name: string) {
  return "Hello " + name; // [!code --]
  const displayName = name.trim() || "friend"; // [!code ++]
  return \`Hello, \${displayName}!\`; // [!code ++]
}`;
  const updated = `export function greet(name: string) {
  const displayName = name.trim() || "friend";
  return \`Hello, \${displayName}!\`;
}`;
  return (
    <CodeBlock className="max-w-2xl">
      <CodeBlockHeader>
        <CodeBlockTitle>greet.ts</CodeBlockTitle>
        <span>Changes</span>
        <CodeBlockCopyButton code={updated} aria-label="Copy updated code" />
      </CodeBlockHeader>
      <CodeBlockContent code={code} language="typescript" />
      <CodeBlockFooter>
        <span className="text-green-700 dark:text-green-400">+ Added</span>
        <span className="text-red-700 dark:text-red-400">− Removed</span>
      </CodeBlockFooter>
    </CodeBlock>
  );
}

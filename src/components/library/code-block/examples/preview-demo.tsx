import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from '@/components/library/code-block';

export function CodeBlockPreviewDemo() {
  const code = `type Message = { role: "user" | "assistant"; content: string };

async function sendMessage(messages: Message[], signal?: AbortSignal) {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
    signal,
  });

  if (!response.ok) throw new Error("Message could not be sent");
  return response.json();
}

const messages: Message[] = [
  { role: "user", content: "Help me plan a small project." },
];

await sendMessage(messages);`;
  return (
    <CodeBlock className="max-w-2xl">
      <CodeBlockHeader>
        <CodeBlockTitle>chat.ts</CodeBlockTitle>
        <CodeBlockCopyButton code={code} />
      </CodeBlockHeader>
      <CodeBlockContent code={code} language="typescript" collapsedLines={8} />
    </CodeBlock>
  );
}

import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockTitle,
} from '@/components/library/code-block';

export function CodeBlockDemo() {
  const code = `class ProductAnalytics:
    def __init__(self, clients):
        self.clients = clients

    def clients_in(self, country):
        return [client for client in self.clients
                if client["country"] == country]

analytics = ProductAnalytics([
    {"name": "Alex", "country": "India"},
    {"name": "Sam", "country": "Canada"},
])
print(analytics.clients_in("India"))`;
  return (
    <CodeBlock className="max-w-2xl">
      <CodeBlockHeader>
        <CodeBlockTitle>analytics.py</CodeBlockTitle>
        <span>Python</span>
        <CodeBlockCopyButton code={code} />
      </CodeBlockHeader>
      <CodeBlockContent code={code} language="python" highlightedLines={[6, 7]} />
      <CodeBlockFooter>
        <span>Filter records by country</span>
        <span>UTF-8</span>
      </CodeBlockFooter>
    </CodeBlock>
  );
}

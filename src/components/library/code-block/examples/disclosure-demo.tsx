'use client';

import { Badge } from '@/components/library/badge';
import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockDisclosure,
  CodeBlockHeader,
  CodeBlockTitle,
} from '@/components/library/code-block';

export function CodeBlockDisclosureDemo() {
  const code = JSON.stringify(
    {
      id: 'project_01',
      name: 'Studio',
      members: [
        { name: 'Alex', role: 'owner' },
        { name: 'Sam', role: 'member' },
      ],
      permissions: { read: true, write: true },
    },
    null,
    2,
  );
  return (
    <CodeBlock className="max-w-xl">
      <CodeBlockHeader>
        <CodeBlockTitle>Response</CodeBlockTitle>
        <Badge status="success" size="xs">
          200 OK
        </Badge>
        <CodeBlockCopyButton code={code} />
      </CodeBlockHeader>
      <CodeBlockDisclosure summary="View JSON response">
        <CodeBlockContent code={code} language="json" lineNumbers={false} className="max-h-64" />
      </CodeBlockDisclosure>
    </CodeBlock>
  );
}

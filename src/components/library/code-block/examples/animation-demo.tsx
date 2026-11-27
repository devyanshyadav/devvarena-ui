'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockTitle,
} from '@/components/library/code-block';

const steps = [
  {
    title: 'Start with sequential requests',
    description: 'Each request waits for the previous one to finish.',
    code: `async function loadDashboard(userId: string) {
  const profile = await fetch(\`/api/users/\${userId}\`)
    .then(response => response.json());
  const projects = await fetch(\`/api/users/\${userId}/projects\`)
    .then(response => response.json());
  const activity = await fetch(\`/api/users/\${userId}/activity\`)
    .then(response => response.json());

  return { profile, projects, activity };
}`,
  },
  {
    title: 'Run independent requests in parallel',
    description: 'Watch the existing requests regroup inside Promise.all.',
    code: `async function loadDashboard(userId: string) {
  const [profile, projects, activity] = await Promise.all([
    fetch(\`/api/users/\${userId}\`)
      .then(response => response.json()),
    fetch(\`/api/users/\${userId}/projects\`)
      .then(response => response.json()),
    fetch(\`/api/users/\${userId}/activity\`)
      .then(response => response.json()),
  ]);

  return { profile, projects, activity };
}`,
  },
  {
    title: 'Extract validation and cancellation',
    description: 'Repeated parsing becomes a helper; HTTP failures now reject.',
    code: `async function request(path: string, signal?: AbortSignal) {
  const response = await fetch(path, { signal });
  if (!response.ok) throw new Error(\`HTTP \${response.status}\`);
  return response.json();
}

async function loadDashboard(userId: string, signal?: AbortSignal) {
  const [profile, projects, activity] = await Promise.all([
    request(\`/api/users/\${userId}\`, signal),
    request(\`/api/users/\${userId}/projects\`, signal),
    request(\`/api/users/\${userId}/activity\`, signal),
  ]);

  return { profile, projects, activity };
}`,
  },
  {
    title: 'Allow partial results without hiding failures',
    description: 'Optional sections can fail independently; profile remains required.',
    code: `async function request(path: string, signal?: AbortSignal) {
  const response = await fetch(path, { signal });
  if (!response.ok) throw new Error(\`HTTP \${response.status}\`);
  return response.json();
}

async function loadDashboard(userId: string, signal?: AbortSignal) {
  const [profile, projects, activity] = await Promise.allSettled([
    request(\`/api/users/\${userId}\`, signal),
    request(\`/api/users/\${userId}/projects\`, signal),
    request(\`/api/users/\${userId}/activity\`, signal),
  ]);

  signal?.throwIfAborted();
  if (profile.status === "rejected") throw profile.reason;

  return {
    profile: profile.value,
    projects: projects.status === "fulfilled" ? projects.value : [],
    activity: activity.status === "fulfilled" ? activity.value : [],
    errors: [projects, activity]
      .filter(result => result.status === "rejected")
      .map(result => result.reason),
  };
}`,
  },
];

export function CodeBlockAnimationDemo() {
  const [step, setStep] = useState(0);
  const { code, title, description } = steps[step];
  return (
    <CodeBlock className="max-w-3xl">
      <CodeBlockHeader>
        <CodeBlockTitle>load-dashboard.ts</CodeBlockTitle>
        <CodeBlockCopyButton code={code} />
      </CodeBlockHeader>
      <div className="px-3 py-3" role="status" aria-atomic="true">
        <p className="text-sm font-medium">{title}</p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{description}</p>
      </div>
      <CodeBlockContent code={code} language="typescript" animate className="max-h-[28rem]" />
      <CodeBlockFooter>
        <span className="tabular-nums">
          Step {step + 1} of {steps.length}
        </span>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            disabled={step === 0}
            onClick={() => setStep((value) => value - 1)}
          >
            Previous
          </Button>
          <Button
            variant="secondary"
            size="sm"
            disabled={step === steps.length - 1}
            onClick={() => setStep((value) => value + 1)}
          >
            Next
          </Button>
        </div>
      </CodeBlockFooter>
    </CodeBlock>
  );
}

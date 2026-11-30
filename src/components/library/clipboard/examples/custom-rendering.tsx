'use client';

import { CircleCheck, Link, RotateCcw } from 'lucide-react';
import {
  Clipboard,
  ClipboardIcon,
  ClipboardLabel,
  ClipboardTrigger,
} from '@/components/library/clipboard';

function ClipboardCustomRenderingDemo() {
  return (
    <Clipboard
      value="https://example.com/invite/design-team"
      resetAfter={4000}
      className="w-full max-w-sm"
    >
      {({ status }) => (
        <div className="grid w-full gap-3">
          <ClipboardTrigger
            render={(props, { status }) => (
              <button {...props} type="button" data-copied={status === 'copied' || undefined} />
            )}
            variant="outline"
            className="w-full ring-2 ring-accent/50 data-[copied]:border-primary data-[copied]:text-primary"
          >
            <ClipboardIcon idleIcon={Link} copiedIcon={CircleCheck} errorIcon={RotateCcw} />
            <ClipboardLabel
              idle="Copy invite link"
              pending="Copying link…"
              copied="Link copied"
              error="Try again"
            />
          </ClipboardTrigger>
          <p className="text-center text-xs text-muted-foreground">
            {status === 'copied'
              ? 'Ready to share with your team.'
              : status === 'error'
                ? 'Copy failed. Check your browser permissions and try again.'
                : 'Invite your team to collaborate.'}
          </p>
        </div>
      )}
    </Clipboard>
  );
}

export { ClipboardCustomRenderingDemo };

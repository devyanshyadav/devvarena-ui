'use client';

import { Clipboard, ClipboardIcon, ClipboardTrigger } from '@/components/library/clipboard';

function ClipboardVariantsDemo() {
  return (
    <div className="flex flex-wrap gap-3">
      {(['primary', 'outline', 'ghost'] as const).map((variant) => (
        <Clipboard key={variant} value="https://example.com/share">
          <ClipboardTrigger size="icon-md" aria-label="Copy share link" variant={variant}>
            <ClipboardIcon />
          </ClipboardTrigger>
        </Clipboard>
      ))}
    </div>
  );
}

export { ClipboardVariantsDemo };

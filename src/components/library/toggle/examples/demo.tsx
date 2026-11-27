'use client';

import { BookmarkIcon } from '@/components/library/soft-icons';
import { Toggle, ToggleIcon } from '@/components/library/toggle';

function ToggleDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Toggle>
        <ToggleIcon>
          <BookmarkIcon className="in-data-pressed:fill-current" />
        </ToggleIcon>
        Bookmark
      </Toggle>
      <Toggle defaultPressed>Follow project</Toggle>
    </div>
  );
}

export { ToggleDemo };

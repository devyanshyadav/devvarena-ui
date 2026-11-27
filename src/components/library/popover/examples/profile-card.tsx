'use client';

import { useState } from 'react';
import { Badge } from '@/components/library/badge';
import { Button } from '@/components/library/button';
import {
  Popover,
  PopoverBody,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverFooter,
  PopoverHeader,
  PopoverShortcut,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/library/popover';
import { DotsIcon, UserIcon } from '@/components/library/soft-icons';

function PopoverProfileCardDemo() {
  const [following, setFollowing] = useState(false);
  const [muted, setMuted] = useState(false);
  const [nestedOpen, setNestedOpen] = useState(false);
  const [note, setNote] = useState('Hover, click, or press the shortcut to inspect @kofi.');

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2 rounded-lg border border-border bg-card px-3.5 py-2.5 text-sm shadow-sm">
        <span className="text-muted-foreground">Reviewed by</span>
        <Popover size="xs" openOnHover delay={180} closeDelay={160} presentation="popover">
          <PopoverTrigger
            variant="outline"
            shortcut="mod+shift+k"
            className="gap-0.5 pr-0 font-mono"
          >
            @kofi
            <PopoverShortcut />
          </PopoverTrigger>
          <PopoverContent arrow align="start" sideOffset={10} className="w-72">
            <PopoverHeader>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <UserIcon aria-hidden="true" className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <PopoverTitle>Kofi Mensah</PopoverTitle>
                    <p className="m-0 font-mono text-xs text-muted-foreground">@kofi</p>
                  </div>
                </div>
                <Badge size="xs" status={muted ? 'warning' : 'success'} icon={null}>
                  {muted ? 'Muted' : 'Active'}
                </Badge>
              </div>
              <PopoverDescription className="pt-1">
                Engineering manager on the platform team. Maintains focus and popup primitives.
              </PopoverDescription>
            </PopoverHeader>
            <PopoverBody className="flex items-center gap-3 text-xs text-muted-foreground">
              <span>
                <strong className="font-semibold text-foreground">142</strong> reviews
              </span>
              <span>·</span>
              <span>
                <strong className="font-semibold text-foreground">18</strong> components
              </span>
            </PopoverBody>
            <PopoverFooter className="justify-between">
              <Button
                size="xs"
                variant={following ? 'outline' : 'primary'}
                onClick={() => {
                  const next = !following;
                  setFollowing(next);
                  setNote(next ? 'Following @kofi.' : 'Unfollowed @kofi.');
                }}
              >
                {following ? 'Following' : 'Follow'}
              </Button>

              <Popover open={nestedOpen} onOpenChange={setNestedOpen} presentation="popover">
                <PopoverTrigger size="icon-xs" variant="ghost" aria-label="More options for @kofi">
                  <DotsIcon aria-hidden="true" />
                </PopoverTrigger>
                <PopoverContent arrow side="right" align="end" sideOffset={8} className="w-56">
                  <PopoverHeader>
                    <PopoverTitle>{muted ? 'Unmute @kofi?' : 'Mute @kofi?'}</PopoverTitle>
                    <PopoverDescription>
                      Press Escape to close only this nested popover.
                    </PopoverDescription>
                  </PopoverHeader>
                  <PopoverFooter className="justify-end">
                    <PopoverClose variant="outline" size="xs">
                      Cancel
                    </PopoverClose>
                    <Button
                      size="xs"
                      variant={muted ? 'primary' : 'destructive'}
                      onClick={() => {
                        const next = !muted;
                        setMuted(next);
                        setNestedOpen(false);
                        setNote(next ? 'Muted notifications from @kofi.' : 'Unmuted @kofi.');
                      }}
                    >
                      {muted ? 'Unmute' : 'Mute'}
                    </Button>
                  </PopoverFooter>
                </PopoverContent>
              </Popover>
            </PopoverFooter>
          </PopoverContent>
        </Popover>
      </div>

      <p role="status" className="m-0 min-h-5 text-center text-xs text-muted-foreground">
        {note}
      </p>
    </div>
  );
}

export { PopoverProfileCardDemo };

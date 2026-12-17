'use client';

import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
  AvatarStatus,
} from '@/components/library/avatar';

const reviewers = [
  { name: 'Ada Lovelace', initials: 'AL', src: 'https://github.com/shadcn.png' },
  { name: 'Grace Hopper', initials: 'GH', src: 'https://github.com/vercel.png' },
  { name: 'Alan Turing', initials: 'AT', src: '' },
];

export function AvatarDemo() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <div className="flex items-center gap-3">
        <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
          <AvatarFallback>
            <span aria-hidden="true">CN</span>
            <span className="sr-only">shadcn</span>
          </AvatarFallback>
          <AvatarStatus status="online" />
        </Avatar>
        <div className="grid gap-0.5">
          <span className="text-sm font-medium text-foreground">Design Systems</span>
          <span className="text-xs text-muted-foreground">3 active reviewers</span>
        </div>
      </div>

      <AvatarGroup aria-label="Reviewers">
        {reviewers.map((person) => (
          <Avatar
            key={person.name}
            size="sm"
            render={<button type="button" aria-label={person.name} />}
          >
            {person.src ? <AvatarImage src={person.src} alt="" /> : null}
            <AvatarFallback aria-hidden="true">{person.initials}</AvatarFallback>
          </Avatar>
        ))}
      </AvatarGroup>
    </div>
  );
}

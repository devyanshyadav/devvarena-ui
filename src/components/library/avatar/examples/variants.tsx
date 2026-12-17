'use client';

import { User } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage, AvatarStatus } from '@/components/library/avatar';

export function AvatarVariantsDemo() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Avatar variant="circle">
        <AvatarImage src="https://github.com/shadcn.png" alt="Circle avatar" />
        <AvatarFallback>CN</AvatarFallback>
        <AvatarStatus status="online" />
      </Avatar>
      <Avatar variant="rounded">
        <AvatarImage src="https://github.com/vercel.png" alt="Rounded avatar" />
        <AvatarFallback>VC</AvatarFallback>
        <AvatarStatus status="away" />
      </Avatar>
      <Avatar variant="circle">
        <AvatarFallback delay={600}>
          <User className="size-4" aria-hidden="true" />
          <span className="sr-only">Guest user</span>
        </AvatarFallback>
        <AvatarStatus status="busy" />
      </Avatar>
      <Avatar variant="rounded">
        <AvatarFallback>TM</AvatarFallback>
        <AvatarStatus status="offline" />
      </Avatar>
    </div>
  );
}

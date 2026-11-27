import { Badge } from '@/components/library/badge';
import {
  PullRequestIcon as GitPullRequest,
  ShieldCheckIcon as ShieldCheck,
} from '@/components/library/soft-icons';

export function BadgeIconsDemo() {
  return (
    <div className="flex max-w-md flex-wrap items-center justify-center gap-3">
      <Badge status="success" icon={<ShieldCheck />}>
        Verified
      </Badge>
      <Badge status="warning" icon={<GitPullRequest />} iconPosition="end">
        Needs review
      </Badge>
      <Badge status="warning" icon={null}>
        No icon
      </Badge>
      <Badge status="success" icon={<span className="size-1.5 rounded-full bg-current" />}>
        Live
      </Badge>
    </div>
  );
}

import type { ComponentProps, ReactNode } from 'react';
import { ChangelogLinkPreviews } from '@/components/docs/changelog-link-previews';
import { HoverCardTrigger } from '@/components/library/hover-card';
import {
  Timeline,
  TimelineBranch,
  TimelineBranchTrigger,
  TimelineConnector,
  TimelineContent,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from '@/components/library/timeline';
import { source } from '@/lib/docs/source';

function ChangelogTimeline({ children }: { children: ReactNode }) {
  return (
    <ChangelogLinkPreviews>
      <Timeline
        aria-label="Devvarena UI updates"
        className="@container mt-8 [--timeline-marker:1rem] [--timeline-gap:0.75rem] [--timeline-row-gap:2.5rem]"
      >
        {children}
      </Timeline>
    </ChangelogLinkPreviews>
  );
}

function ChangelogEntry({
  dateTime,
  date,
  related = [],
  children,
}: {
  dateTime: string;
  date: string;
  related?: readonly { title: string; description: ReactNode }[];
  children: ReactNode;
}) {
  return (
    <TimelineItem className="gap-y-1 @md:grid-cols-[6.5rem_var(--timeline-marker)_minmax(0,1fr)] @md:gap-y-0">
      <TimelineConnector className="bottom-0 top-4 @md:start-[calc(7.25rem+var(--timeline-marker)/2)]" />
      <TimelineMarker variant="plain" className="text-primary @md:col-start-2" />
      <div className="col-start-2 row-start-1 leading-4 @md:col-start-1 @md:text-end">
        <TimelineTime dateTime={dateTime}>{date}</TimelineTime>
      </div>
      <TimelineContent className="col-start-2 row-start-2 py-0 @md:col-start-3 @md:row-start-1 [&>h2]:mt-0 [&>h2]:mb-3 [&>h2]:text-lg [&>ul]:my-0">
        {children}
      </TimelineContent>
      {related.length > 0 && (
        <TimelineBranch className="@md:col-start-3">
          <TimelineBranchTrigger>{`Show ${related.length} related updates`}</TimelineBranchTrigger>
          <Timeline
            aria-label={`Related updates for ${date}`}
            className="not-prose pt-3 [--timeline-gap:0.5rem] [--timeline-row-gap:0.75rem]"
          >
            {related.map(({ title, description }) => (
              <TimelineItem key={title} value={title}>
                <TimelineConnector />
                <TimelineMarker variant="plain" />
                <TimelineContent className="row-start-1 py-0">
                  <TimelineTitle className="m-0 text-sm leading-4 font-medium">
                    {title}
                  </TimelineTitle>
                  <p className="mt-1 text-sm text-muted-foreground [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-2">
                    {description}
                  </p>
                </TimelineContent>
              </TimelineItem>
            ))}
          </Timeline>
        </TimelineBranch>
      )}
    </TimelineItem>
  );
}

function ChangelogLink({ href, children, ...props }: ComponentProps<'a'>) {
  const page = href?.startsWith('/docs/')
    ? source.getPage(href.slice('/docs/'.length).split('#')[0].split('/'))
    : undefined;

  if (!page) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  }

  return (
    <HoverCardTrigger
      href={href}
      payload={{ title: page.data.title, description: page.data.description }}
      {...props}
    >
      {children}
    </HoverCardTrigger>
  );
}

export { ChangelogEntry, ChangelogLink, ChangelogTimeline };

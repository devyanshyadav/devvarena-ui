'use client';

import { Fragment, useEffect, useState } from 'react';
import { Badge } from '@/components/library/badge';
import { Button } from '@/components/library/button';
import { Separator } from '@/components/library/separator';
import { ArchiveIcon, LinkIcon, RotateLeftIcon } from '@/components/library/soft-icons';
import { createToaster, ToastRegion } from '@/components/library/toast';

type Project = {
  id: string;
  name: string;
  updated: string;
  archived: boolean;
};

const initialProjects: Project[] = [
  { id: 'spec', name: 'Q4 Launch Spec', updated: 'Edited 4m ago', archived: false },
  { id: 'tokens', name: 'Design Tokens v3', updated: 'Edited 2h ago', archived: false },
  { id: 'mobile', name: 'Mobile Navigation', updated: 'Edited yesterday', archived: false },
];

function ToastDemo() {
  const [queue] = useState(() => createToaster());
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [eventLog, setEventLog] = useState('Archive a project or press Alt+T to focus toasts.');

  useEffect(() => () => queue.dismiss(), [queue]);

  function archiveProject(project: Project) {
    setProjects((current) =>
      current.map((item) => (item.id === project.id ? { ...item, archived: true } : item)),
    );
    queue.success(`${project.name} archived`, {
      description: 'Moved out of active workspace projects.',
      action: {
        label: 'Undo',
        onAction: async () => {
          await new Promise<void>((resolve) => setTimeout(resolve, 650));
          setProjects((current) =>
            current.map((item) => (item.id === project.id ? { ...item, archived: false } : item)),
          );
          setEventLog(`Restored ${project.name}.`);
        },
      },
      cancel: {
        label: 'Keep archived',
        onCancel: () => setEventLog(`Kept ${project.name} in archive.`),
      },
      onDismiss: ({ reason }) => setEventLog(`Toast closed (${reason}).`),
    });
  }

  function shareProject(project: Project) {
    queue.info(`Share link ready for ${project.name}`, {
      description: 'Anyone in your workspace can view this document.',
      action: {
        label: 'Open docs',
        href: '/docs/components/toast',
      },
    });
  }

  return (
    <div className="w-full max-w-md space-y-3">
      <ul className="m-0 list-none overflow-hidden rounded-lg border border-border bg-card p-0 shadow-sm">
        {projects.map((project, index) => (
          <Fragment key={project.id}>
            {index > 0 && (
              <li aria-hidden="true">
                <Separator />
              </li>
            )}
            <li className="flex items-center justify-between gap-3 px-3.5 py-2.5">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="truncate text-sm font-medium text-foreground">
                    {project.name}
                  </span>
                  <Badge size="xs" status={project.archived ? 'neutral' : 'success'} icon={null}>
                    {project.archived ? 'Archived' : 'Active'}
                  </Badge>
                </div>
                <p className="m-0 mt-0.5 text-xs text-muted-foreground">{project.updated}</p>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <Button
                  size="icon-xs"
                  variant="ghost"
                  aria-label={`Share ${project.name}`}
                  onClick={() => shareProject(project)}
                >
                  <LinkIcon aria-hidden="true" />
                </Button>
                {project.archived ? (
                  <Button
                    size="xs"
                    variant="outline"
                    onClick={() => {
                      setProjects((current) =>
                        current.map((item) =>
                          item.id === project.id ? { ...item, archived: false } : item,
                        ),
                      );
                      setEventLog(`Restored ${project.name}.`);
                    }}
                  >
                    <RotateLeftIcon aria-hidden="true" />
                    Restore
                  </Button>
                ) : (
                  <Button size="xs" variant="secondary" onClick={() => archiveProject(project)}>
                    <ArchiveIcon aria-hidden="true" />
                    Archive
                  </Button>
                )}
              </div>
            </li>
          </Fragment>
        ))}
      </ul>

      <p role="status" className="m-0 min-h-5 text-xs text-muted-foreground">
        {eventLog}
      </p>

      <ToastRegion toaster={queue} progress shortcut="alt+t" />
    </div>
  );
}

export { ToastDemo };

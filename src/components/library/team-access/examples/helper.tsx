/** Invite row: email field, role, submit (default demo uses three columns on md+). */
export const inviteFormClassName =
  'grid min-w-0 grid-cols-1 items-end gap-2 md:grid-cols-[minmax(0,1fr)_auto_auto] [&>button]:w-full';

/** Collapse + fade when `data-exiting` is set on the row. */
export const memberRowClassName =
  'rounded-md data-exiting:grid data-exiting:grid-rows-[0fr] data-exiting:animate-out data-exiting:fade-out-0 data-exiting:duration-200 motion-reduce:data-exiting:duration-0';

export function memberInitials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

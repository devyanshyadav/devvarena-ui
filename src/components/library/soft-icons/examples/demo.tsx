import { iconRegistry } from '@/components/library/soft-icons/registry';

export function SoftIconsDemo() {
  return (
    <div className="grid w-full max-w-3xl grid-cols-3 gap-6 p-4 md:grid-cols-4 lg:grid-cols-5">
      {Object.entries(iconRegistry).map(([name, Icon]) => (
        <div key={name} className="flex min-w-0 flex-col items-center gap-3 text-foreground">
          <Icon className="size-8" />
          <span className="break-all text-center text-xs text-muted-foreground">{name}</span>
        </div>
      ))}
    </div>
  );
}

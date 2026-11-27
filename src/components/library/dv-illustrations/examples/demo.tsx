import { illustrationRegistry } from '@/components/library/dv-illustrations/registry';

export function DvIllustrationsDemo() {
  return (
    <div className="grid w-full max-w-3xl grid-cols-2 gap-x-4 gap-y-8 p-4 md:grid-cols-3 lg:grid-cols-4">
      {Object.entries(illustrationRegistry).map(([name, Illustration]) => (
        <div key={name} className="flex min-w-0 flex-col items-center gap-3">
          <Illustration />
          <span className="text-center text-xs text-muted-foreground">{name}</span>
        </div>
      ))}
    </div>
  );
}

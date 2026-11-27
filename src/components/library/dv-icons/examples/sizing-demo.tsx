import { DvCopy, DvFolder, DvStar, DvTrash } from '@/components/library/dv-icons';

export function DvIconsSizingDemo() {
  return (
    <div className="w-full max-w-lg space-y-6 p-4">
      {[16, 20, 24, 32].map((size) => (
        <div key={size} className="flex items-center justify-between gap-4 text-foreground">
          <span className="w-10 text-xs tabular-nums text-muted-foreground">{size}px</span>
          <DvFolder size={size} />
          <DvCopy size={size} />
          <DvStar size={size} />
          <DvTrash size={size} />
        </div>
      ))}
    </div>
  );
}

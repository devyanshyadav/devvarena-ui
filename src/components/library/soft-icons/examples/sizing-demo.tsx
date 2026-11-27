import { CopyIcon, FolderIcon, StarIcon, TrashIcon } from '@/components/library/soft-icons';

export function SoftIconsSizingDemo() {
  return (
    <div className="w-full max-w-lg space-y-6 p-4">
      {[16, 20, 24, 32].map((size) => (
        <div key={size} className="flex items-center justify-between gap-4 text-foreground">
          <span className="w-10 text-xs tabular-nums text-muted-foreground">{size}px</span>
          <FolderIcon size={size} />
          <CopyIcon size={size} />
          <StarIcon size={size} />
          <TrashIcon size={size} />
        </div>
      ))}
    </div>
  );
}

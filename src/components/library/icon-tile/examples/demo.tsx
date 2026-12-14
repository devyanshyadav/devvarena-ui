import { DvIconTile } from '@/components/library/dv-icons';
import { IconTile, type IconTileVariant } from '@/components/library/icon-tile';

const variants: { variant: IconTileVariant; label: string }[] = [
  { variant: 'primary', label: 'Primary' },
  { variant: 'secondary', label: 'Secondary' },
  { variant: 'outline', label: 'Outline' },
  { variant: 'tertiary', label: 'Tertiary' },
  { variant: 'ghost', label: 'Ghost' },
  { variant: 'destructive', label: 'Destructive' },
  { variant: 'destructive-soft', label: 'Destructive soft' },
];

function IconTileDemo() {
  return (
    <ul className="m-0 flex list-none flex-wrap justify-center gap-x-5 gap-y-4 p-0">
      {variants.map(({ variant, label }) => (
        <li key={variant} className="grid justify-items-center gap-2 text-xs text-muted-foreground">
          <IconTile variant={variant}>
            <DvIconTile />
          </IconTile>
          <span>{label}</span>
        </li>
      ))}
    </ul>
  );
}

export { IconTileDemo };

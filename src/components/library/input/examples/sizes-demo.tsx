import { DvUser } from '@/components/library/dv-icons';
import { Input } from '@/components/library/input';

export function InputSizesDemo() {
  return (
    <div className="grid w-full max-w-md gap-5">
      <Input
        size="xs"
        label="Extra small"
        labelVariant="floating"
        name="xsName"
        icon={<DvUser />}
        description="h-7 — 28px control height."
      />
      <Input
        size="sm"
        label="Small"
        labelVariant="floating"
        name="smallName"
        icon={<DvUser />}
        description="h-8 — 32px control height."
      />
      <Input
        size="md"
        label="Default"
        labelVariant="floating"
        name="defaultName"
        icon={<DvUser />}
        description="h-10 — 40px control height."
      />
      <Input
        size="lg"
        label="Large"
        labelVariant="wave"
        name="largeName"
        icon={<DvUser />}
        description="h-12 — 48px control height."
      />
    </div>
  );
}

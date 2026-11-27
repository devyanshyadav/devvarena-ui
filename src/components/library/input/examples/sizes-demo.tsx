import { Input } from '@/components/library/input';
import { UserIcon } from '@/components/library/soft-icons';

export function InputSizesDemo() {
  return (
    <div className="grid w-full max-w-md gap-5">
      <Input
        size="xs"
        label="Extra small"
        labelVariant="floating"
        name="xsName"
        icon={<UserIcon />}
        description="h-7 — 28px control height."
      />
      <Input
        size="sm"
        label="Small"
        labelVariant="floating"
        name="smallName"
        icon={<UserIcon />}
        description="h-8 — 32px control height."
      />
      <Input
        size="md"
        label="Default"
        labelVariant="floating"
        name="defaultName"
        icon={<UserIcon />}
        description="h-10 — 40px control height."
      />
      <Input
        size="lg"
        label="Large"
        labelVariant="wave"
        name="largeName"
        icon={<UserIcon />}
        description="h-12 — 48px control height."
      />
    </div>
  );
}

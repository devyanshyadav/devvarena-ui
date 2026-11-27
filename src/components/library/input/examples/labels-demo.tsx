import { Input } from '@/components/library/input';
import { LockIcon, UserIcon } from '@/components/library/soft-icons';

export function InputLabelsDemo() {
  return (
    <div className="grid w-full max-w-md gap-5">
      <Input
        variant="outline"
        label="Full name"
        labelVariant="floating"
        name="fullName"
        autoComplete="name"
        icon={<UserIcon />}
        description="Focus or enter a value to lift the label."
      />
      <Input
        label="Work email"
        labelVariant="wave"
        name="email"
        type="email"
        autoComplete="email"
        waveDelay={24}
      />
      <Input
        variant="underline"
        label="Password"
        labelVariant="wave"
        name="password"
        type="password"
        autoComplete="new-password"
        icon={<LockIcon />}
        iconPosition="end"
      />
      <Input
        variant="ghost"
        label="Workspace"
        labelVariant="floating"
        name="workspace"
        defaultValue="Design studio"
        description="Prefilled values keep their label raised."
      />
    </div>
  );
}

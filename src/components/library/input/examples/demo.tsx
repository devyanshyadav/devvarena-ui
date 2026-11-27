import { Input } from '@/components/library/input';
import { LinkIcon, ScanSearchIcon, UserIcon } from '@/components/library/soft-icons';

export function InputDemo() {
  return (
    <div className="grid w-full max-w-md gap-5">
      <Input
        label="Your name"
        name="name"
        autoComplete="name"
        placeholder="Alex Morgan"
        icon={<UserIcon />}
        description="The name your teammates will see."
      />
      <Input
        variant="outline"
        label="Website"
        type="url"
        name="website"
        autoComplete="url"
        placeholder="https://studio.example"
        icon={<LinkIcon />}
        iconPosition="end"
      />
      <Input
        variant="ghost"
        label="Search files"
        type="search"
        name="search"
        placeholder="Find a project"
        icon={<ScanSearchIcon />}
      />
      <Input variant="underline" label="Project name" name="project" placeholder="A new idea" />
    </div>
  );
}

//#region imports
'use client';

import {
  Select,
  SelectClear,
  SelectContent,
  SelectEmpty,
  SelectField,
  SelectGroup,
  SelectGroupLabel,
  SelectInput,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectLabel,
  SelectList,
  SelectSelectAll,
  SelectTrigger,
  SelectValue,
  SelectValueIcon,
} from '@/components/library/select';
import { FolderIcon, GlobeIcon, WindowIcon } from '@/components/library/soft-icons';

const sources = [
  { id: 'workspace', label: 'Workspace files', Icon: FolderIcon },
  { id: 'page', label: 'Current page', Icon: WindowIcon },
  { id: 'web', label: 'Public web', Icon: GlobeIcon },
];

const projectGroups = [
  {
    label: 'Design',
    items: [
      { value: 'identity', label: 'Brand identity' },
      { value: 'tokens', label: 'Design tokens' },
    ],
  },
  {
    label: 'Engineering',
    items: [
      { value: 'docs', label: 'Documentation' },
      { value: 'release', label: 'Release tooling', disabled: true },
    ],
  },
];
//#endregion

//#region objects
export function SelectClearDemo() {
  return (
    <SelectField>
      <Select
        items={sources.map(({ id, label }) => ({ value: id, label }))}
        defaultValue={sources[0].id}
      >
        <SelectLabel>Search source</SelectLabel>
        <div className="relative">
          <SelectTrigger>
            <SelectValueIcon className="flex size-4 shrink-0 [&_svg]:size-4" />
            <SelectValue placeholder="Choose a source" />
          </SelectTrigger>
          <SelectClear
            className="absolute end-10 top-1/2 z-10 -translate-y-1/2"
            aria-label="Clear search source"
          />
        </div>
        <SelectContent alignItemWithTrigger={false}>
          {sources.map((source) => (
            <SelectItem
              key={source.id}
              value={source.id}
              label={source.label}
              icon={<source.Icon />}
            >
              <SelectItemText>{source.label}</SelectItemText>
              <SelectItemIndicator />
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </SelectField>
  );
}
//#endregion

//#region search
export function SelectSearchDemo() {
  return (
    <SelectField>
      <Select
        multiple
        itemToLabel={(value) =>
          projectGroups.flatMap((group) => group.items).find((item) => item.value === value)
            ?.label ?? value
        }
        defaultValue={['tokens']}
      >
        <SelectLabel>Projects</SelectLabel>
        <SelectTrigger>
          <SelectValue placeholder="Choose projects" maxLabels={2} />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false}>
          <SelectInput aria-label="Filter projects" placeholder="Filter projects…" />
          <SelectEmpty>No projects match.</SelectEmpty>
          <SelectList>
            {projectGroups.map((group) => (
              <SelectGroup key={group.label}>
                <SelectGroupLabel>{group.label}</SelectGroupLabel>
                <SelectSelectAll>Select all {group.label.toLowerCase()} projects</SelectSelectAll>
                {group.items.map(({ value, label, disabled }) => (
                  <SelectItem key={value} value={value} label={label} disabled={disabled}>
                    <SelectItemText>{label}</SelectItemText>
                    <SelectItemIndicator />
                  </SelectItem>
                ))}
              </SelectGroup>
            ))}
          </SelectList>
        </SelectContent>
      </Select>
    </SelectField>
  );
}
//#endregion

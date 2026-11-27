'use client';

import {
  Autocomplete,
  AutocompleteArrow,
  AutocompleteClear,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteInput,
  AutocompleteInputGroup,
  AutocompleteItem,
  AutocompleteItemIcon,
  AutocompleteItemText,
  AutocompleteLabel,
  AutocompleteList,
  AutocompleteSeparator,
  AutocompleteTrigger,
} from '@/components/library/autocomplete';
import { FileTextIcon, SearchIcon } from '@/components/library/soft-icons';

function AutocompleteGroupsDemo() {
  return (
    <div className="w-full max-w-sm">
      <Autocomplete openOnFocus filter="fuzzy" presentation="popover">
        <AutocompleteInputGroup>
          <AutocompleteLabel labelVariant="wave">Find a resource</AutocompleteLabel>
          <AutocompleteInput variant="outline" placeholder="Try Getting started…" />
          <AutocompleteClear />
          <AutocompleteTrigger />
        </AutocompleteInputGroup>
        <AutocompleteContent sideOffset={8}>
          <AutocompleteArrow />
          <AutocompleteEmpty>No resources found.</AutocompleteEmpty>
          <AutocompleteList>
            <AutocompleteGroup>
              <AutocompleteGroupLabel>Guides</AutocompleteGroupLabel>
              <AutocompleteItem value="Getting started" keywords={['setup', 'install']}>
                <AutocompleteItemIcon>
                  <FileTextIcon />
                </AutocompleteItemIcon>
                <AutocompleteItemText />
              </AutocompleteItem>
              <AutocompleteItem value="Keyboard shortcuts">
                <AutocompleteItemIcon>
                  <FileTextIcon />
                </AutocompleteItemIcon>
                <AutocompleteItemText />
              </AutocompleteItem>
            </AutocompleteGroup>
            <AutocompleteSeparator />
            <AutocompleteGroup>
              <AutocompleteGroupLabel>Tools</AutocompleteGroupLabel>
              <AutocompleteItem value="Search">
                <AutocompleteItemIcon>
                  <SearchIcon />
                </AutocompleteItemIcon>
                <AutocompleteItemText />
              </AutocompleteItem>
              <AutocompleteItem value="Advanced search" disabled>
                <AutocompleteItemIcon>
                  <SearchIcon />
                </AutocompleteItemIcon>
                <AutocompleteItemText />
              </AutocompleteItem>
            </AutocompleteGroup>
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
    </div>
  );
}

export { AutocompleteGroupsDemo };

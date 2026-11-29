'use client';

import { useId } from 'react';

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
  AutocompleteList,
  AutocompleteSeparator,
  AutocompleteTrigger,
} from '@/components/library/autocomplete';
import { DvFileText, DvSearch } from '@/components/library/dv-icons';
import { Label } from '@/components/library/label';

function AutocompleteGroupsDemo() {
  const labelId = useId();
  return (
    <div className="w-full max-w-sm">
      <Autocomplete openOnFocus filter="fuzzy" presentation="popover">
        <div className="relative grid w-full min-w-0 gap-2">
          <Label htmlFor={labelId} variant="wave">
            Find a resource
          </Label>
          <AutocompleteInputGroup>
            <AutocompleteInput id={labelId} variant="outline" placeholder="Try Getting started…" />
            <AutocompleteClear />
            <AutocompleteTrigger />
          </AutocompleteInputGroup>
        </div>
        <AutocompleteContent sideOffset={8}>
          <AutocompleteArrow />
          <AutocompleteEmpty>No resources found.</AutocompleteEmpty>
          <AutocompleteList>
            <AutocompleteGroup>
              <AutocompleteGroupLabel>Guides</AutocompleteGroupLabel>
              <AutocompleteItem value="Getting started" keywords={['setup', 'install']}>
                <AutocompleteItemIcon>
                  <DvFileText />
                </AutocompleteItemIcon>
                <AutocompleteItemText />
              </AutocompleteItem>
              <AutocompleteItem value="Keyboard shortcuts">
                <AutocompleteItemIcon>
                  <DvFileText />
                </AutocompleteItemIcon>
                <AutocompleteItemText />
              </AutocompleteItem>
            </AutocompleteGroup>
            <AutocompleteSeparator />
            <AutocompleteGroup>
              <AutocompleteGroupLabel>Tools</AutocompleteGroupLabel>
              <AutocompleteItem value="Search">
                <AutocompleteItemIcon>
                  <DvSearch />
                </AutocompleteItemIcon>
                <AutocompleteItemText />
              </AutocompleteItem>
              <AutocompleteItem value="Advanced search" disabled>
                <AutocompleteItemIcon>
                  <DvSearch />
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

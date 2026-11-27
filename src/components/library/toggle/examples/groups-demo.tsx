'use client';

import { useState } from 'react';
import { Toggle, ToggleGroup } from '@/components/library/toggle';

const views = {
  list: ['All projects', 'Recently updated', 'Archived'],
  grid: ['Design', 'Engineering', 'Marketing'],
  board: ['To do', 'In progress', 'Done'],
} as const;

type View = keyof typeof views;

function ToggleGroupsDemo() {
  const [view, setView] = useState<View[]>(['list']);

  return (
    <div className="grid gap-3">
      <ToggleGroup aria-label="Text formatting" multiple>
        <Toggle value="bold" aria-label="Bold" className="font-bold">
          B
        </Toggle>
        <Toggle value="italic" aria-label="Italic" className="italic">
          I
        </Toggle>
        <Toggle value="underline" aria-label="Underline" className="underline">
          U
        </Toggle>
        <Toggle value="strike" aria-label="Strikethrough" className="line-through">
          S
        </Toggle>
      </ToggleGroup>
      <div className="grid w-full gap-3">
        <ToggleGroup
          aria-label="Workspace view"
          value={view}
          onValueChange={setView}
          loop={false}
          deselectable={false}
        >
          <Toggle value="list">List view</Toggle>
          <Toggle value="grid">Grid view</Toggle>
          <Toggle value="board">Board view</Toggle>
        </ToggleGroup>
        <ToggleGroup orientation="vertical" aria-label="Project visibility" defaultValue={['team']}>
          <Toggle value="private">Private</Toggle>
          <Toggle value="team">Team</Toggle>
          <Toggle value="public">Public</Toggle>
        </ToggleGroup>
      </div>
    </div>
  );
}

export { ToggleGroupsDemo };

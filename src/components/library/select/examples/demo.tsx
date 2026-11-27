'use client';

import { useId } from 'react';
import {
  Select,
  SelectContent,
  SelectField,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/library/select';
import {
  FileIcon as HiOutlineDocumentText,
  PaintBrushIcon as HiOutlinePaintBrush,
  ImageIcon as HiOutlinePhoto,
  SwatchIcon as HiOutlineSwatch,
} from '@/components/library/soft-icons';

const tools = [
  { value: 'canvas', label: 'Canvas' },
  { value: 'pixel', label: 'Pixel Studio' },
  { value: 'vector', label: 'Vector Lab' },
  { value: 'layout', label: 'Layout' },
];

function SelectDemo() {
  const hintId = useId();
  const adaptiveHintId = useId();
  return (
    <div className="grid w-full max-w-2xl gap-6 sm:grid-cols-2">
      <SelectField>
        <Select items={tools} name="tool" presentation="auto" defaultValue="canvas">
          <SelectLabel>Design tool</SelectLabel>
          <SelectTrigger aria-describedby={hintId}>
            <SelectValue placeholder="Choose a tool" />
          </SelectTrigger>
          <SelectContent
            mobileTitle="Choose a design tool"
            alignItemWithTrigger={false}
            align="start"
          >
            <SelectItem
              value="canvas"
              icon={<HiOutlineSwatch />}
              description="Interfaces, components, and design systems"
            >
              <SelectItemText>Canvas</SelectItemText>
              <SelectItemIndicator />
            </SelectItem>
            <SelectItem
              value="pixel"
              icon={<HiOutlinePhoto />}
              description="Photo editing and compositing"
            >
              <SelectItemText>Pixel Studio</SelectItemText>
              <SelectItemIndicator />
            </SelectItem>
            <SelectItem
              value="vector"
              icon={<HiOutlinePaintBrush />}
              description="Illustrations and scalable artwork"
            >
              <SelectItemText>Vector Lab</SelectItemText>
              <SelectItemIndicator />
            </SelectItem>
            <SelectItem
              value="layout"
              icon={<HiOutlineDocumentText />}
              description="Editorial layouts and print"
              disabled
            >
              <SelectItemText>Layout</SelectItemText>
              <SelectItemIndicator />
            </SelectItem>
          </SelectContent>
        </Select>
      </SelectField>

      <SelectField>
        <Select items={tools} name="alignedTool" defaultValue="pixel">
          <SelectLabel>Trigger-aligned</SelectLabel>
          <SelectTrigger aria-describedby={adaptiveHintId}>
            <SelectValue placeholder="Choose a tool" />
          </SelectTrigger>
          <SelectContent mobileTitle="Choose a design tool" alignItemWithTrigger>
            {tools.map((tool) => (
              <SelectItem key={tool.value} value={tool.value}>
                <SelectItemText>{tool.label}</SelectItemText>
                <SelectItemIndicator />
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </SelectField>
    </div>
  );
}

export { SelectDemo };

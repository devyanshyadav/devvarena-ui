'use client';

import { useState } from 'react';
import { Button } from '@/components/library/button';
import {
  Select,
  SelectContent,
  SelectDescription,
  SelectField,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/library/select';
import { UserIcon } from '@/components/library/soft-icons';

type Member = {
  id: number;
  name: string;
  email: string;
};

const members: Member[] = [
  { id: 101, name: 'Hollis Grant', email: 'hollis@acme.dev' },
  { id: 102, name: 'Inès Moreau', email: 'ines@acme.dev' },
  { id: 103, name: 'Kofi Mensah', email: 'kofi@acme.dev' },
  { id: 104, name: 'Wren Takahashi', email: 'wren@acme.dev' },
];

const labels = [
  { value: 'accessibility', label: 'Accessibility' },
  { value: 'design-system', label: 'Design system' },
  { value: 'performance', label: 'Performance' },
  { value: 'docs', label: 'Documentation' },
];

function SelectTriageFormDemo() {
  const [submitted, setSubmitted] = useState<string>(
    'Submit the form to inspect FormData values. Reset restores defaults.',
  );

  return (
    <div className="w-full max-w-sm space-y-3">
      <form
        id="select-triage-form"
        className="space-y-4 rounded-lg border border-border bg-card p-4 shadow-sm"
        onSubmit={(event) => {
          event.preventDefault();
          const entries = [...new FormData(event.currentTarget)].map(
            ([key, val]) => `${key}=${String(val)}`,
          );
          setSubmitted(`Submitted: ${entries.join(' & ')}`);
        }}
        onReset={() => setSubmitted('Form reset to initial defaults.')}
      >
        <SelectField>
          <Select<Member>
            name="assignee"
            required
            defaultValue={{ ...members[1] }}
            itemToValue={(member) => String(member.id)}
            itemToLabel={(member) => member.name}
            isItemEqualToValue={(item, value) => item.id === value.id}
            placeholder="Unassigned"
          >
            <SelectLabel>Assignee (object value)</SelectLabel>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent mobileTitle="Assign issue">
              {members.map((member) => (
                <SelectItem
                  key={member.id}
                  value={member}
                  icon={<UserIcon />}
                  description={member.email}
                >
                  <SelectItemText>{member.name}</SelectItemText>
                  <SelectItemIndicator />
                </SelectItem>
              ))}
            </SelectContent>
            <SelectDescription>
              Matches by <code>member.id</code> and submits the numeric ID.
            </SelectDescription>
          </Select>
        </SelectField>

        <SelectField>
          <Select
            name="labels"
            multiple
            items={labels}
            defaultValue={['accessibility', 'design-system']}
            placeholder="Add labels"
          >
            <SelectLabel>Labels</SelectLabel>
            <SelectTrigger>
              <SelectValue maxLabels={2} />
            </SelectTrigger>
            <SelectContent mobileTitle="Issue labels">
              {labels.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  <SelectItemText>{item.label}</SelectItemText>
                  <SelectItemIndicator />
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </SelectField>

        <div className="flex items-center justify-end gap-2 pt-1">
          <Button type="reset" variant="outline" size="sm">
            Reset
          </Button>
          <Button type="submit" size="sm">
            Save triage
          </Button>
        </div>
      </form>

      <p role="status" className="m-0 min-h-5 font-mono text-xs text-muted-foreground">
        {submitted}
      </p>
    </div>
  );
}

export { SelectTriageFormDemo };

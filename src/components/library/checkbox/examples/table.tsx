'use client';

import { Checkbox, CheckboxGroup } from '@/components/library/checkbox';

const reports = [
  { value: 'weekly', title: 'Weekly activity', owner: 'Operations' },
  { value: 'quarterly', title: 'Quarterly review', owner: 'Finance' },
  { value: 'usage', title: 'Workspace usage', owner: 'Product' },
];
const reportValues = reports.map(({ value }) => value);

function CheckboxTableDemo() {
  return (
    <CheckboxGroup
      aria-label="Report selection"
      allValues={reportValues}
      defaultValue={['weekly']}
      className="w-full max-w-lg"
    >
      <table className="w-full text-start text-sm">
        <caption className="sr-only">Reports</caption>
        <thead className="text-muted-foreground">
          <tr>
            <th scope="col" className="p-2 text-start">
              <Checkbox parent size="sm" aria-label="Select all reports" />
            </th>
            <th scope="col" className="p-2 text-start">
              Report
            </th>
            <th scope="col" className="p-2 text-start">
              Owner
            </th>
          </tr>
        </thead>
        <tbody>
          {reports.map(({ value, title, owner }) => (
            <tr key={value}>
              <td className="p-2">
                <Checkbox aria-label={`Select ${title}`} size="sm" value={value} />
              </td>
              <th scope="row" className="p-2 text-start font-medium">
                {title}
              </th>
              <td className="p-2 text-muted-foreground">{owner}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </CheckboxGroup>
  );
}

export { CheckboxTableDemo };

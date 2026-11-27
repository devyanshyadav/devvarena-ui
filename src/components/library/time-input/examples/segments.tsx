'use client';

import { Field, FieldLabel } from '@ui-sdk/react/field';
import { TimeInput, TimeInputSegment } from '@/components/library/time-input';

export function TimeInputSegmentsDemo() {
  return (
    <Field className={'flex flex-col'}>
      <FieldLabel className="mb-2 block text-sm font-medium">Reminder time</FieldLabel>
      <TimeInput defaultValue="16:20" hourCycle={12}>
        {({ segments }) =>
          segments.map((segment) => (
            <TimeInputSegment
              key={segment.key}
              segment={segment}
              className="data-[type=dayPeriod]:font-semibold"
            />
          ))
        }
      </TimeInput>
    </Field>
  );
}

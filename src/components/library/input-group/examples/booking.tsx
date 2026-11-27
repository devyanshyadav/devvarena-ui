'use client';

import { InputGroup, InputGroupItem, InputGroupText } from '@/components/library/input-group';
import { Select, SelectContent, SelectTrigger, SelectValue } from '@/components/library/select';
import { TimeInput } from '@/components/library/time-input';

export function InputGroupBookingDemo() {
  return (
    <InputGroup aria-label="Digest schedule" className="w-full max-w-sm">
      <InputGroupItem>
        <InputGroupText>Every</InputGroupText>
      </InputGroupItem>
      <InputGroupItem grow>
        <Select items={['Weekday', 'Monday', 'Friday', 'Day']} defaultValue="Weekday">
          <SelectTrigger aria-label="Repeat frequency">
            <SelectValue />
          </SelectTrigger>
          <SelectContent />
        </Select>
      </InputGroupItem>
      <InputGroupItem>
        <InputGroupText>at</InputGroupText>
      </InputGroupItem>
      <InputGroupItem>
        <TimeInput aria-label="Delivery time" defaultValue="09:30" hourCycle={24} />
      </InputGroupItem>
    </InputGroup>
  );
}

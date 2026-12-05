'use client';

import { useState } from 'react';
import {
  CalendarGrid,
  createDatePickerController,
  DatePicker,
  DatePickerContent,
  DatePickerField,
  DatePickerViewport,
} from '@/components/library/date-picker';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/library/select';

const monthFormatter = new Intl.DateTimeFormat('fr-FR', { month: 'long' });

const months = Array.from({ length: 12 }, (_, index) => ({
  value: String(index + 1).padStart(2, '0'),
  label: monthFormatter.format(new Date(2001, index, 1)),
}));

const years = Array.from({ length: 2026 - 1920 + 1 }, (_, index) => String(1920 + index));

function DatePickerLocalizedDemo() {
  const [controller] = useState(createDatePickerController);
  const [month, setMonth] = useState('04');
  const [year, setYear] = useState('2001');

  function updateView(nextYear: string, nextMonth: string) {
    setYear(nextYear);
    setMonth(nextMonth);
    controller.setMonth(`${nextYear}-${nextMonth}`);
  }

  return (
    <DatePicker
      locale="fr-FR"
      size="sm"
      controller={controller}
      defaultValue="2001-04-12"
      min="1920-01-01"
      max="2026-11-16"
      className="w-full max-w-xs space-y-1.5"
    >
      <DatePickerField startLabel="Date de naissance" triggerLabel="Ouvrir le calendrier" />
      <DatePickerContent aria-label="Calendrier">
        <DatePickerViewport>
          <div className="mb-2 flex justify-center gap-2">
            <Select
              size="xs"
              value={month}
              onValueChange={(next) => {
                if (next) updateView(year, next);
              }}
            >
              <SelectTrigger variant="outline" aria-label="Mois" className="w-28">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {months.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select
              size="xs"
              value={year}
              onValueChange={(next) => {
                if (next) updateView(next, month);
              }}
            >
              <SelectTrigger variant="outline" aria-label="Année" className="w-20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {years.map((item) => (
                  <SelectItem key={item} value={item}>
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <CalendarGrid />
        </DatePickerViewport>
      </DatePickerContent>
    </DatePicker>
  );
}

export { DatePickerLocalizedDemo };

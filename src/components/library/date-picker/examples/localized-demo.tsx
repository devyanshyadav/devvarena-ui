'use client';

import {
  CalendarGrid,
  CalendarMonthSelect,
  CalendarYearSelect,
  DatePicker,
  DatePickerContent,
  DatePickerField,
  DatePickerViewport,
} from '@/components/library/date-picker';

function DatePickerLocalizedDemo() {
  return (
    <DatePicker
      locale="fr-FR"
      size="sm"
      defaultValue="2001-04-12"
      min="1920-01-01"
      max="2026-11-16"
      className="w-full max-w-xs space-y-1.5"
    >
      <DatePickerField startLabel="Date de naissance" triggerLabel="Ouvrir le calendrier" />
      <DatePickerContent aria-label="Calendrier">
        <DatePickerViewport>
          <div className="mb-2 flex justify-center gap-2">
            <CalendarMonthSelect
              aria-label="Mois"
              className="rounded-md border border-border bg-background px-2 py-1"
            />
            <CalendarYearSelect
              aria-label="Année"
              className="rounded-md border border-border bg-background px-2 py-1"
            />
          </div>
          <CalendarGrid />
        </DatePickerViewport>
      </DatePickerContent>
    </DatePicker>
  );
}

export { DatePickerLocalizedDemo };

"use client";

import { TIME_SLOTS } from "@/lib/constants";

type TimeSlotPickerProps = {
  selected: string;
  onSelect: (slot: string) => void;
};

export function TimeSlotPicker({ selected, onSelect }: TimeSlotPickerProps) {
  return (
    <div className="space-y-2">
      <p className="block text-xs font-medium text-neutral-800">Бажаний час</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Оберіть час">
        {TIME_SLOTS.map((slot) => (
          <button
            key={slot}
            type="button"
            aria-pressed={selected === slot}
            onClick={() => onSelect(selected === slot ? "" : slot)}
            className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
              selected === slot
                ? "border-neutral-900 bg-neutral-900 text-white shadow-sm"
                : "border-neutral-200 bg-white/90 text-neutral-700 hover:border-neutral-400 hover:bg-neutral-50"
            }`}
          >
            {slot}
          </button>
        ))}
      </div>
    </div>
  );
}

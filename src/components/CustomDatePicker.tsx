"use client";

import { useState, useRef, useEffect, useCallback } from "react";

const MONTHS_UK = [
  "Січень", "Лютий", "Березень", "Квітень", "Травень", "Червень",
  "Липень", "Серпень", "Вересень", "Жовтень", "Листопад", "Грудень",
] as const;

const DAYS_UK = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"] as const;

function formatDisplay(dateStr: string): string {
  if (!dateStr) return "";
  const [y, m, d] = dateStr.split("-");
  return `${d}.${m}.${y}`;
}

function buildCalendarCells(year: number, month: number): (number | null)[] {
  const startDow = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array<null>(startDow).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

function toIsoDate(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

type CustomDatePickerProps = {
  value: string;
  onChange: (value: string) => void;
  error?: string;
};

function CalendarNavButton({
  direction,
  onClick,
}: {
  direction: "prev" | "next";
  onClick: () => void;
}) {
  const path =
    direction === "prev" ? "M15 19l-7-7 7-7" : "M9 5l7 7-7 7";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "Попередній місяць" : "Наступний місяць"}
      className="rounded-lg p-1.5 transition hover:bg-neutral-100"
    >
      <svg
        aria-hidden="true"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d={path} />
      </svg>
    </button>
  );
}

function CalendarHeader({
  year,
  month,
  onPrev,
  onNext,
}: {
  year: number;
  month: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <CalendarNavButton direction="prev" onClick={onPrev} />
      <span className="text-sm font-medium text-neutral-900">
        {MONTHS_UK[month]} {year}
      </span>
      <CalendarNavButton direction="next" onClick={onNext} />
    </div>
  );
}

function CalendarDayGrid({
  cells,
  today,
  viewYear,
  viewMonth,
  selectedValue,
  onSelect,
}: {
  cells: (number | null)[];
  today: Date;
  viewYear: number;
  viewMonth: number;
  selectedValue: string;
  onSelect: (day: number) => void;
}) {
  const selParts = selectedValue ? selectedValue.split("-").map(Number) : null;

  return (
    <>
      <div className="mb-1 grid grid-cols-7">
        {DAYS_UK.map((d) => (
          <div key={d} className="py-1 text-center text-[10px] font-medium text-neutral-400">
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-y-1">
        {cells.map((day, i) => {
          if (!day) return <div key={i} />;
          const cellDate = new Date(viewYear, viewMonth, day);
          const isPast = cellDate < today;
          const isSelected =
            selParts !== null &&
            selParts[0] === viewYear &&
            selParts[1] === viewMonth + 1 &&
            selParts[2] === day;
          return (
            <button
              key={i}
              type="button"
              disabled={isPast}
              onClick={() => onSelect(day)}
              className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full text-xs transition ${
                isSelected
                  ? "bg-neutral-900 font-semibold text-white"
                  : isPast
                  ? "cursor-not-allowed text-neutral-300"
                  : "text-neutral-700 hover:bg-neutral-100"
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>
    </>
  );
}

export function CustomDatePicker({ value, onChange, error }: CustomDatePickerProps) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [open, setOpen] = useState(false);
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const ref = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setOpen(false), []);

  const handlePrevMonth = useCallback(() => {
    setViewMonth((m) => {
      if (m === 0) { setViewYear((y) => y - 1); return 11; }
      return m - 1;
    });
  }, []);

  const handleNextMonth = useCallback(() => {
    setViewMonth((m) => {
      if (m === 11) { setViewYear((y) => y + 1); return 0; }
      return m + 1;
    });
  }, []);

  const handleSelectDay = useCallback(
    (day: number) => {
      const cellDate = new Date(viewYear, viewMonth, day);
      if (cellDate < today) return;
      onChange(toIsoDate(viewYear, viewMonth, day));
      close();
    },
    [viewYear, viewMonth, today, onChange, close]
  );

  useEffect(() => {
    function onOutsideClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) close();
    }
    document.addEventListener("mousedown", onOutsideClick);
    return () => document.removeEventListener("mousedown", onOutsideClick);
  }, [close]);

  const cells = buildCalendarCells(viewYear, viewMonth);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label="Відкрити календар"
        onClick={() => setOpen((o) => !o)}
        className={`flex w-full items-center justify-between rounded-xl border bg-white/90 px-3.5 py-2.5 text-sm shadow-sm outline-none transition ${
          error
            ? "border-red-400"
            : "border-neutral-200 focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900/60"
        } ${value ? "text-neutral-900" : "text-neutral-400"}`}
      >
        <span>{value ? formatDisplay(value) : "Оберіть дату"}</span>
        <svg
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-neutral-400"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      </button>

      {open && (
        <div className="absolute z-50 mt-2 w-72 rounded-2xl border border-neutral-100 bg-white p-4 shadow-xl">
          <CalendarHeader
            year={viewYear}
            month={viewMonth}
            onPrev={handlePrevMonth}
            onNext={handleNextMonth}
          />
          <CalendarDayGrid
            cells={cells}
            today={today}
            viewYear={viewYear}
            viewMonth={viewMonth}
            selectedValue={value}
            onSelect={handleSelectDay}
          />
        </div>
      )}
    </div>
  );
}

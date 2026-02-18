"use client";

import { useState, useRef, useEffect, useCallback, useId } from "react";

type CustomSelectProps = {
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  error?: string;
};

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={`h-4 w-4 shrink-0 text-neutral-400 transition-transform ${open ? "rotate-180" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

function SelectOption({
  option,
  isSelected,
  onSelect,
}: {
  option: string;
  isSelected: boolean;
  onSelect: (option: string) => void;
}) {
  return (
    <button
      type="button"
      role="option"
      aria-selected={isSelected}
      onClick={() => onSelect(option)}
      className={`w-full px-4 py-2.5 text-left text-sm transition hover:bg-neutral-50 ${
        isSelected ? "bg-neutral-50 font-medium text-neutral-900" : "text-neutral-700"
      }`}
    >
      {option}
    </button>
  );
}

export function CustomSelect({
  options,
  value,
  onChange,
  placeholder,
  error,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const listboxId = useId();

  const close = useCallback(() => setOpen(false), []);

  const handleSelect = useCallback(
    (option: string) => {
      onChange(option);
      close();
    },
    [onChange, close]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowDown" && !open) setOpen(true);
    },
    [open, close]
  );

  useEffect(() => {
    function onOutsideClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) close();
    }
    document.addEventListener("mousedown", onOutsideClick);
    return () => document.removeEventListener("mousedown", onOutsideClick);
  }, [close]);

  return (
    <div ref={ref} className="relative" onKeyDown={handleKeyDown}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={() => setOpen((o) => !o)}
        className={`flex w-full items-center justify-between rounded-xl border bg-white/90 px-3.5 py-2.5 text-sm shadow-sm outline-none transition ${
          error
            ? "border-red-400"
            : "border-neutral-200 focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900/60"
        } ${value ? "text-neutral-900" : "text-neutral-400"}`}
      >
        <span>{value || placeholder}</span>
        <ChevronIcon open={open} />
      </button>

      {open && (
        <div
          id={listboxId}
          role="listbox"
          className="absolute z-50 mt-2 w-full overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-xl"
        >
          {options.map((opt) => (
            <SelectOption
              key={opt}
              option={opt}
              isSelected={value === opt}
              onSelect={handleSelect}
            />
          ))}
        </div>
      )}
    </div>
  );
}

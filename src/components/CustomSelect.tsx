"use client";

import { useState, useRef, useEffect } from "react";

type Props = {
  options: string[];
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  error?: string;
};

export function CustomSelect({ options, value, onChange, placeholder, error }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className={`w-full flex items-center justify-between rounded-xl border bg-white/90 px-3.5 py-2.5 text-sm shadow-sm outline-none transition ${
          error
            ? "border-red-400"
            : "border-neutral-200 focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900/60"
        } ${value ? "text-neutral-900" : "text-neutral-400"}`}
      >
        <span>{value || placeholder}</span>
        <svg
          className={`w-4 h-4 text-neutral-400 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute z-50 mt-2 w-full rounded-2xl border border-neutral-100 bg-white shadow-xl overflow-hidden">
          {options.map(opt => (
            <button
              key={opt}
              type="button"
              onClick={() => { onChange(opt); setOpen(false); }}
              className={`w-full text-left px-4 py-2.5 text-sm transition hover:bg-neutral-50 ${
                value === opt ? "font-medium text-neutral-900 bg-neutral-50" : "text-neutral-700"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

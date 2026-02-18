import type { PriceItem } from "@/types";

export function PriceCard({ name, desc, price }: PriceItem) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-2xl border border-neutral-200 bg-white/90 px-4 py-4 sm:px-5 sm:py-5">
      <div>
        <p className="text-sm font-medium text-neutral-900 sm:text-base">{name}</p>
        <p className="mt-1 text-xs leading-relaxed text-neutral-600 sm:text-sm">{desc}</p>
      </div>
      <p className="whitespace-nowrap text-sm font-semibold text-neutral-900 sm:text-base">
        {price}
      </p>
    </div>
  );
}

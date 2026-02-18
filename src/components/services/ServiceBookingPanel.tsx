"use client";

import { scrollToId } from "@/lib/constants";
import { ServiceFeatureList } from "@/components/services/ServiceFeatureList";

export function ServiceBookingPanel() {
  return (
    <div className="glass-panel space-y-6 p-6 sm:p-7 lg:p-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-neutral-500">
            Перший візит
          </p>
          <p className="mt-1 text-base font-semibold text-neutral-900 sm:text-lg">
            Консультація та підбір форми безкоштовно
          </p>
        </div>
        <span className="rounded-full bg-neutral-900 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white">
          1 клієнт = 1 запис
        </span>
      </div>

      <ServiceFeatureList />

      <button
        type="button"
        onClick={() => scrollToId("booking")}
        className="primary-button w-full justify-center"
      >
        Записатися на зручний час
      </button>

      <p className="text-[11px] leading-relaxed text-neutral-500">
        Запис підтверджується особисто в чаті. Після заявки майстер напише
        вам у Viber, щоб узгодити точний час та деталі.
      </p>
    </div>
  );
}

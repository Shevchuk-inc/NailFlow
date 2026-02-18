"use client";

import { scrollToId, PHONE_NUMBER } from "@/lib/constants";

export function HeroCTA() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <button
        type="button"
        onClick={() => scrollToId("booking")}
        className="primary-button"
      >
        Записатися онлайн
      </button>
      <a href={`tel:${PHONE_NUMBER}`} className="ghost-button">
        Подзвонити майстру
      </a>
    </div>
  );
}

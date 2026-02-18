"use client";

import { scrollToId } from "@/lib/constants";

const PRICES_TIPS = [
  "Перед записом можна надіслати фото поточного стану нігтів",
  "Попередження про перенесення запису мінімум за 24 години",
  "Можливість підібрати базу під ваш спосіб життя",
];

export function PricesBookingPanel() {
  return (
    <div className="glass-panel space-y-5 p-6 sm:p-7 lg:p-8">
      <p className="text-xs uppercase tracking-[0.16em] text-neutral-500">
        Для тих, хто планує наперед
      </p>
      <p className="text-base font-semibold text-neutral-900 sm:text-lg">
        Рекомендуємо записуватися на 2–3 тижні вперед, щоб забронювати
        зручний час, особливо вечори та суботу.
      </p>
      <ul className="space-y-2 text-xs text-neutral-600 sm:text-sm">
        {PRICES_TIPS.map((tip) => (
          <li key={tip}>• {tip}</li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => scrollToId("booking")}
        className="primary-button w-full justify-center"
      >
        Записатися за поточною вартістю
      </button>
    </div>
  );
}

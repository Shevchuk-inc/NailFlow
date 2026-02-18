"use client";

import { scrollToId } from "@/lib/constants";

const priceList = [
  {
    name: "Манікюр + покриття гель-лаком",
    desc: "Повний комплекс: підготовка, вирівнювання та однотонне покриття.",
    price: "від 900 грн",
  },
  {
    name: "Манікюр без покриття",
    desc: "Акуратна форма та чистота нігтів з живильним фінішем.",
    price: "від 600 грн",
  },
  {
    name: "Зміцнення / вирівнювання нігтьової пластини",
    desc: "Для тонких, ламких або нерівних нігтів.",
    price: "від 300 грн",
  },
  {
    name: "Дизайн (акценти, френч, мінімалізм)",
    desc: "Розрахунок індивідуально, залежно від складності.",
    price: "від 30 грн / ніготь",
  },
];

export function PricesSection() {
  return (
    <section
      id="prices"
      className="section-padding bg-white/70"
      aria-labelledby="prices-title"
    >
      <div className="container-padded space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="prices-title" className="section-title">
              Актуальні ціни
            </h2>
            <p className="section-subtitle max-w-xl">
              Прозорий прайс без прихованих доплат. Точна вартість
              підтверджується майстром перед процедурою, залежно від
              складності дизайну та стану нігтів.
            </p>
          </div>
          <div className="rounded-2xl border border-neutral-200 bg-neutral-50/90 px-4 py-3 text-xs sm:text-sm text-neutral-700 max-w-xs">
            <p className="font-medium text-neutral-900">
              Для постійних клієнтів
            </p>
            <p className="mt-1">
              Діють персональні умови та пріоритет при записі.
            </p>
          </div>
        </div>

        <div className="grid min-w-0 gap-4 sm:gap-6 lg:grid-cols-[1.1fr,0.9fr] items-start">
          <div className="min-w-0 space-y-3">
            {priceList.map((service) => (
              <div
                key={service.name}
                className="flex items-start justify-between gap-4 rounded-2xl border border-neutral-200 bg-white/90 px-4 py-4 sm:px-5 sm:py-5"
              >
                <div>
                  <p className="text-sm sm:text-base font-medium text-neutral-900">
                    {service.name}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    {service.desc}
                  </p>
                </div>
                <p className="text-sm sm:text-base font-semibold text-neutral-900 whitespace-nowrap">
                  {service.price}
                </p>
              </div>
            ))}
          </div>

          <div className="glass-panel p-6 sm:p-7 lg:p-8 space-y-5">
            <p className="text-xs uppercase tracking-[0.16em] text-neutral-500">
              Для тих, хто планує наперед
            </p>
            <p className="text-base sm:text-lg font-semibold text-neutral-900">
              Рекомендуємо записуватися на 2–3 тижні вперед, щоб
              забронювати зручний час, особливо вечори та суботу.
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-neutral-600">
              <li>• Перед записом можна надіслати фото поточного стану нігтів</li>
              <li>• Попередження про перенесення запису мінімум за 24 години</li>
              <li>• Можливість підібрати базу під ваш спосіб життя</li>
            </ul>
            <button
              type="button"
              onClick={() => scrollToId("booking")}
              className="primary-button w-full justify-center cursor-pointer"
            >
              Записатися за поточною вартістю
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

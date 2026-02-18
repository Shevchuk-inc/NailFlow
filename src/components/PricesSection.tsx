import { PriceCard } from "@/components/prices/PriceCard";
import { LoyaltyBadge } from "@/components/prices/LoyaltyBadge";
import { PricesBookingPanel } from "@/components/prices/PricesBookingPanel";
import type { PriceItem } from "@/types";

const PRICE_LIST: PriceItem[] = [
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
          <LoyaltyBadge />
        </div>

        <div className="grid min-w-0 items-start gap-4 sm:gap-6 lg:grid-cols-[1.1fr,0.9fr]">
          <div className="min-w-0 space-y-3">
            {PRICE_LIST.map((item) => (
              <PriceCard key={item.name} {...item} />
            ))}
          </div>
          <PricesBookingPanel />
        </div>
      </div>
    </section>
  );
}

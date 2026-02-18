"use client";

import { AnimatedServiceCard } from "@/components/AnimatedServiceCard";
import { scrollToId } from "@/lib/constants";

const services = [
  {
    title: "Апаратний та комбінований манікюр",
    desc: "Ідеальна чистота кутикули з урахуванням анатомії вашої нігтьової пластини.",
  },
  {
    title: "Зміцнення та вирівнювання",
    desc: "База преміум-класу, комфортна товщина та форма без «важких» нігтів.",
  },
  {
    title: "Гель-лак преміум якості",
    desc: "Стійкість покриття 3–4 тижні без сколів за умови дбайливого носіння.",
  },
  {
    title: "Дизайн з акцентом на стиль",
    desc: "Ніжні відтінки, мінімалістичний декор, актуальні поєднання кольорів.",
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="section-padding"
      aria-labelledby="services-title"
    >
      <div className="container-padded grid min-w-0 gap-8 sm:gap-10 lg:grid-cols-[1.1fr,0.9fr] items-start">
        <div>
          <h2 id="services-title" className="section-title">
            Те, що робить манікюр дійсно преміальним
          </h2>
          <p className="section-subtitle">
            Кожен запис — це персональний простір без черг та поспіху.
            Стерильний інструмент, якісні матеріали та увага до дрібних
            деталей, які помітні лише зблизька.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {services.map((item) => (
              <AnimatedServiceCard
                key={item.title}
                title={item.title}
                desc={item.desc}
              />
            ))}
          </div>
        </div>

        <div className="glass-panel p-6 sm:p-7 lg:p-8 space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-neutral-500">
                Перший візит
              </p>
              <p className="mt-1 text-base sm:text-lg font-semibold text-neutral-900">
                Консультація та підбір форми безкоштовно
              </p>
            </div>
            <span className="rounded-full bg-neutral-900 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white">
              1 клієнт = 1 запис
            </span>
          </div>
          <ul className="space-y-3 text-xs sm:text-sm text-neutral-600">
            <li>• Використання одноразових витратних матеріалів</li>
            <li>• Повна дезінфекція та стерилізація інструментів</li>
            <li>• Підбір довжини та форми, комфортної саме вам</li>
            <li>• Рекомендації по догляду вдома після процедури</li>
          </ul>
          <button
            type="button"
            onClick={() => scrollToId("booking")}
            className="primary-button w-full justify-center cursor-pointer"
          >
            Записатися на зручний час
          </button>
          <p className="text-[11px] text-neutral-500 leading-relaxed">
            Запис підтверджується особисто в чаті. Після заявки майстер
            напише вам у Viber, щоб узгодити точний час та деталі.
          </p>
        </div>
      </div>
    </section>
  );
}

import { AnimatedServiceCard } from "@/components/AnimatedServiceCard";
import { ServiceBookingPanel } from "@/components/services/ServiceBookingPanel";
import type { ServiceItem } from "@/types";

const SERVICES_LIST: ServiceItem[] = [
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
      <div className="container-padded grid min-w-0 items-start gap-8 sm:gap-10 lg:grid-cols-[1.1fr,0.9fr]">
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
            {SERVICES_LIST.map((item, index) => (
              <AnimatedServiceCard
                key={item.title}
                title={item.title}
                desc={item.desc}
                index={index}
              />
            ))}
          </div>
        </div>

        <ServiceBookingPanel />
      </div>
    </section>
  );
}

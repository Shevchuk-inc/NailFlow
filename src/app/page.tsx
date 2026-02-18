"use client";

import { useActionState } from "react";
import { HeroVisual } from "@/components/HeroVisual";
import { AnimatedServiceCard } from "@/components/AnimatedServiceCard";
import { Gallery } from "@/components/Gallery";
import { submitBooking } from "@/app/actions";

const PHONE_NUMBER = "+380XXXXXXXXX"; // TODO: замініть на реальний номер майстра
const VIBER_DEEPLINK = `viber://chat?number=${encodeURIComponent(
  PHONE_NUMBER.replace("+", "")
)} `;
const TELEGRAM_LINK = "https://t.me/username"; // TODO: за потреби оновити

const scrollToId = (id: string) => {
  if (typeof window === "undefined") return;
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
};

export default function Home() {
  return (
    <div className="min-h-screen min-w-0 overflow-x-hidden text-neutral-900">
      <header className="sticky top-0 z-40 border-b border-white/50 bg-white/70 backdrop-blur-xl">
        <div className="container-padded flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-10 flex-shrink-0">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#f7e9f2] via-[#e6dde8] to-[#d8cbd6] shadow-sm" />
              <div className="absolute inset-[2px] rounded-xl bg-white flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-5 w-5 text-neutral-800"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 2L3 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                  <path
                    d="M9 12l2 2 4-4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="flex flex-col text-xs sm:text-sm leading-tight">
              <span className="font-semibold tracking-tight text-neutral-900">
                Манікюр Святопетрівське
              </span>
              <span className="text-neutral-500 text-[10px] sm:text-xs">
                преміум студія манікюру
              </span>
            </div>
          </div>
          <nav className="hidden items-center gap-6 text-xs sm:flex sm:text-sm text-neutral-700">
            <button
              type="button"
              onClick={() => scrollToId("services")}
              className="cursor-pointer hover:text-neutral-950 transition"
            >
              Послуги
            </button>
            <button
              type="button"
              onClick={() => scrollToId("gallery")}
              className="cursor-pointer hover:text-neutral-950 transition"
            >
              Галерея
            </button>
            <button
              type="button"
              onClick={() => scrollToId("prices")}
              className="cursor-pointer hover:text-neutral-950 transition"
            >
              Ціни
            </button>
            <button
              type="button"
              onClick={() => scrollToId("location")}
              className="cursor-pointer hover:text-neutral-950 transition"
            >
              Адреса
            </button>
            <button
              type="button"
              onClick={() => scrollToId("booking")}
              className="primary-button h-10 px-5 text-xs sm:text-sm cursor-pointer"
            >
              Записатися
            </button>
          </nav>
          <button
            type="button"
            onClick={() => scrollToId("booking")}
            className="sm:hidden primary-button h-9 px-4 text-xs cursor-pointer"
          >
            Запис
          </button>
        </div>
      </header>

      <main className="min-w-0 overflow-x-hidden">
        {/* Hero */}
        <section
          className="section-padding hero-gradient-ring"
          aria-labelledby="hero-title"
        >
          <div className="container-padded grid min-w-0 gap-8 sm:gap-10 lg:grid-cols-[1.1fr,0.9fr] items-center">
            <div className="min-w-0 space-y-6 sm:space-y-8">
              <div className="badge-soft gradient-pill">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span>Вільні вікна вже цього тижня</span>
              </div>
              <div>
                <h1
                  id="hero-title"
                  className="text-[32px] sm:text-[40px] lg:text-[46px] font-semibold tracking-tight text-neutral-900 leading-[1.1]"
                >
                  Преміум манікюр&nbsp;
                  <span className="whitespace-nowrap">
                    у Святопетрівському
                  </span>
                </h1>
                <p className="mt-4 max-w-xl text-sm sm:text-base text-neutral-600 leading-relaxed">
                  Затишна приватна студія з акцентом на стерильність, деталізацію
                  та природну естетику. Покриття, зміцнення, дизайн і корекція
                  форми нігтів — все, щоб руки виглядали дорого кожен день.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToId("booking")}
                  className="primary-button cursor-pointer"
                >
                  Записатися онлайн
                </button>
                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="ghost-button cursor-pointer"
                >
                  Подзвонити майстру
                </a>
              </div>
              <dl className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm text-neutral-600 max-w-md">
                <div>
                  <dt className="font-medium text-neutral-900">
                    Локація студії
                  </dt>
                  <dd>Святопетрівське, вул. Теплична 48</dd>
                </div>
                <div>
                  <dt className="font-medium text-neutral-900">
                    Формат запису
                  </dt>
                  <dd>за попереднім записом у зручний для вас час</dd>
                </div>
              </dl>
            </div>

            <HeroVisual />
          </div>
        </section>

        {/* Services */}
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
                {[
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
                ].map((item) => (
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

        {/* Prices */}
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
                {[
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
                ].map((service) => (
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

        {/* Gallery */}
        <Gallery />

        {/* Booking form */}
        <section
          id="booking"
          className="section-padding"
          aria-labelledby="booking-title"
        >
          <div className="container-padded grid min-w-0 gap-8 sm:gap-10 lg:grid-cols-[1.1fr,0.9fr] items-start">
            <div>
              <h2 id="booking-title" className="section-title">
                Залиште заявку на запис
              </h2>
              <p className="section-subtitle">
                Заповніть кілька полів — та отримайте відповідь у Viber з
                підтвердженням часу та детальної вартості. Це не зобов&apos;язує
                до запису, доки ви не підтвердите зручний варіант.
              </p>

              <BookingForm />
            </div>

            <aside className="glass-panel p-6 sm:p-7 lg:p-8 space-y-5">
              <p className="text-xs uppercase tracking-[0.16em] text-neutral-500">
                Контакти
              </p>
              <div className="space-y-3 text-xs sm:text-sm text-neutral-700">
                <div>
                  <p className="font-medium text-neutral-900">Телефон</p>
                  <a
                    href={`tel:${PHONE_NUMBER}`}
                    className="mt-1 inline-flex items-center gap-2 text-neutral-700 hover:text-neutral-950"
                  >
                    <span>{PHONE_NUMBER}</span>
                  </a>
                </div>
                <div>
                  <p className="font-medium text-neutral-900">Чати</p>
                  <div className="mt-1 flex flex-wrap gap-3">
                    <a
                      href={VIBER_DEEPLINK}
                      className="gradient-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-neutral-900 shadow-sm hover:shadow-md transition"
                    >
                      Viber
                    </a>
                    <a
                      href={TELEGRAM_LINK}
                      className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white/80 px-4 py-2 text-xs font-medium text-neutral-800 shadow-sm hover:bg-white transition"
                    >
                      Telegram
                    </a>
                  </div>
                  <p className="mt-2 text-[11px] text-neutral-500">
                    Натисніть, щоб відкрити чат із майстром та надіслати фото
                    чи запитання.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Location & map */}
        <section
          id="location"
          className="section-padding bg-white/70"
          aria-labelledby="location-title"
        >
          <div className="container-padded space-y-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 id="location-title" className="section-title">
                  Як нас знайти у Святопетрівському
                </h2>
                <p className="section-subtitle max-w-xl">
                  Студія розташована у тихому районі Святопетрівського. Точну
                  локацію та орієнтири ви отримаєте після підтвердження запису.
                </p>
              </div>
            </div>

            <div className="grid min-w-0 gap-6 sm:gap-8 lg:grid-cols-[0.9fr,1.1fr] items-stretch">
              <div className="space-y-4 text-sm text-neutral-700">
                <div className="glass-panel p-5 sm:p-6 space-y-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-neutral-500">
                      Адреса студії
                    </p>
                    <p className="mt-1 text-base font-semibold text-neutral-900">
                      Україна, Київська область,
                      <br />
                      с. Святопетрівське, вул. Теплична 48
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-neutral-500">
                      Графік роботи
                    </p>
                    <p className="mt-1">
                      Пн–Сб: 09:00–20:00
                      <br />
                      Нд — за попередньою домовленістю
                    </p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-neutral-600">
                  Після запису ви отримаєте детальну геолокацію, фото входу та
                  під&apos;їздів, щоб легко знайти студію з першого разу.
                </p>
              </div>

              <div className="glass-panel overflow-hidden h-[320px] sm:h-[380px]">
                <iframe
                  title="Карта локації студії манікюру у Святопетрівському"
                  src="https://www.google.com/maps?q=50.34675,30.32085&hl=uk&z=15&output=embed"
                  loading="lazy"
                  className="h-full w-full border-0"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/60 bg-white/80">
        <div className="container-padded flex flex-col gap-3 py-6 text-[11px] sm:flex-row sm:items-center sm:justify-between sm:text-xs text-neutral-600">
          <p>
            © {new Date().getFullYear()} Манікюр Святопетрівське. Усі права
            захищені.
          </p>
          <p>
            Оптимізовано під пошуковий запит{" "}
            <strong>«манікюр святопетрівське»</strong>.
          </p>
        </div>
      </footer>
    </div>
  );
}

const initialBookingState = { success: false, message: "" };

function BookingForm() {
  const [state, formAction] = useActionState(
    submitBooking,
    initialBookingState
  );

  return (
    <form
      action={formAction}
      className="mt-8 glass-panel p-5 sm:p-6 lg:p-7 space-y-5"
    >
      <p className="text-xs sm:text-sm text-neutral-600 rounded-xl bg-neutral-50 border border-neutral-100 px-3 py-2.5">
        Заявка надсилається <strong>майстру студії</strong> через цей сайт.
        Відповідь ви отримаєте у <strong>Viber</strong> на вказаний номер — там
        узгодять дату та час.
      </p>
      {state?.message && (
        <p
          className={`text-sm rounded-xl px-3 py-2.5 ${
            state.success
              ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
              : "bg-red-50 text-red-800 border border-red-200"
          }`}
          role="alert"
        >
          {state.message}
        </p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="name"
            className="block text-xs font-medium text-neutral-800"
          >
            Ім&apos;я *
          </label>
          <input
            id="name"
            name="name"
            required
            className="w-full rounded-xl border border-neutral-200 bg-white/90 px-3.5 py-2.5 text-sm text-neutral-900 shadow-sm outline-none transition focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900/60"
            placeholder="Як до вас звертатися"
          />
        </div>
        <div className="space-y-1.5">
          <label
            htmlFor="phone"
            className="block text-xs font-medium text-neutral-800"
          >
            Телефон / Viber *
          </label>
          <input
            id="phone"
            name="phone"
            required
            className="w-full rounded-xl border border-neutral-200 bg-white/90 px-3.5 py-2.5 text-sm text-neutral-900 shadow-sm outline-none transition focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900/60"
            placeholder="+380..."
          />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="service"
            className="block text-xs font-medium text-neutral-800"
          >
            Бажана послуга
          </label>
          <select
            id="service"
            name="service"
            className="w-full rounded-xl border border-neutral-200 bg-white/90 px-3.5 py-2.5 text-sm text-neutral-900 shadow-sm outline-none transition focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900/60"
            defaultValue=""
          >
            <option value="" disabled>
              Оберіть варіант
            </option>
            <option value="Манікюр + покриття">Манікюр + покриття</option>
            <option value="Манікюр без покриття">Манікюр без покриття</option>
            <option value="Зміцнення / вирівнювання">
              Зміцнення / вирівнювання
            </option>
            <option value="Дизайн / спецзапит">Дизайн / спецзапит</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label
            htmlFor="time"
            className="block text-xs font-medium text-neutral-800"
          >
            Бажаний час
          </label>
          <input
            id="time"
            name="time"
            className="w-full rounded-xl border border-neutral-200 bg-white/90 px-3.5 py-2.5 text-sm text-neutral-900 shadow-sm outline-none transition focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900/60"
            placeholder="Наприклад: будні після 18:00"
          />
        </div>
      </div>
      <div className="space-y-1.5">
        <label
          htmlFor="comment"
          className="block text-xs font-medium text-neutral-800"
        >
          Коментар
        </label>
        <textarea
          id="comment"
          name="comment"
          rows={3}
          className="w-full rounded-xl border border-neutral-200 bg-white/90 px-3.5 py-2.5 text-sm text-neutral-900 shadow-sm outline-none transition focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900/60 resize-none"
          placeholder="Опишіть стан нігтів, побажання по довжині та формі. За бажанням — вставте посилання на фото."
        />
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="primary-button w-full sm:w-auto cursor-pointer"
        >
          Надіслати заявку в студію
        </button>
        <p className="text-[11px] text-neutral-500">
          Надсилаючи форму, ви погоджуєтеся на зв&apos;язок у Viber або по
          телефону для підтвердження запису.
        </p>
      </div>
    </form>
  );
}


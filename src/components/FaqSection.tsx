"use client";

import { useState } from "react";

const FAQ_ITEMS = [
  {
    question: "Скільки коштує манікюр у Святопетрівському?",
    answer:
      "Манікюр без покриття — від 600 грн, манікюр з гель-лаком — від 900 грн, зміцнення нігтьової пластини — від 300 грн. Дизайн розраховується індивідуально від 30 грн/ніготь. Точна вартість підтверджується майстром перед процедурою.",
  },
  {
    question: "Як записатись на манікюр онлайн?",
    answer:
      "Заповніть форму запису на сайті: оберіть послугу, зручну дату та час. Після відправки форми майстер підтвердить запис у Telegram або Viber протягом кількох годин.",
  },
  {
    question: "Скільки тримається гель-лак?",
    answer:
      "При дбайливому носінні покриття гель-лаком преміум якості тримається 3–4 тижні без сколів. Термін залежить від стану нігтьової пластини та умов носіння.",
  },
  {
    question: "Чи є стерилізація інструментів?",
    answer:
      "Так, стерильність — один з головних пріоритетів студії. Весь металевий інструмент проходить повний цикл дезінфекції та стерилізації. Одноразові матеріали використовуються лише один раз.",
  },
  {
    question: "Де знаходиться студія манікюру?",
    answer:
      "Студія NailFlow розташована за адресою: с. Святопетрівське, вул. Теплична 48, Київська область. Точні орієнтири ви отримаєте після підтвердження запису.",
  },
  {
    question: "Який графік роботи студії?",
    answer:
      "Студія працює понеділок–субота з 09:00 до 20:00. У неділю — за попередньою домовленістю. Запис обов'язковий.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="section-padding"
      aria-labelledby="faq-title"
    >
      <div className="container-padded max-w-3xl">
        <h2 id="faq-title" className="section-title">
          Часті запитання
        </h2>
        <p className="section-subtitle mb-8">
          Відповіді на найпоширеніші запитання про студію манікюру у
          Святопетрівському.
        </p>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className="rounded-2xl border border-neutral-200 bg-white/80 overflow-hidden"
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span className="text-sm font-medium text-neutral-900 sm:text-base">
                    {item.question}
                  </span>
                  <span
                    className={`shrink-0 text-neutral-400 transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                    aria-hidden="true"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M10 4v12M4 10h12"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-4">
                    <p className="text-sm leading-relaxed text-neutral-600">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { HeroVisual } from "@/components/HeroVisual";
import { scrollToId, PHONE_NUMBER } from "@/lib/constants";

export function HeroSection() {
  return (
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
              className="text-[clamp(26px,6vw,46px)] sm:text-[40px] lg:text-[46px] font-semibold tracking-tight text-neutral-900 leading-[1.1]"
            >
              Преміум манікюр
              <br className="sm:hidden" />
              <span className="hidden sm:inline">&nbsp;</span>
              <span className="inline">
                у&nbsp;Святопетрівському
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
  );
}

import { HeroVisual } from "@/components/HeroVisual";
import { HeroCTA } from "@/components/hero/HeroCTA";
import { HeroStats } from "@/components/hero/HeroStats";

export function HeroSection() {
  return (
    <section
      className="section-padding hero-gradient-ring"
      aria-labelledby="hero-title"
    >
      <div className="container-padded grid min-w-0 items-center gap-8 sm:gap-10 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="min-w-0 space-y-6 sm:space-y-8">
          <div className="badge-soft gradient-pill">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>Вільні вікна вже цього тижня</span>
          </div>

          <div>
            <h1
              id="hero-title"
              className="text-[clamp(26px,6vw,46px)] font-semibold leading-[1.1] tracking-tight text-neutral-900 sm:text-[40px] lg:text-[46px]"
            >
              Преміум манікюр
              <br className="sm:hidden" />
              <span className="hidden sm:inline">&nbsp;</span>
              <span className="inline">у&nbsp;Святопетрівському</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-neutral-600 sm:text-base">
              Затишна приватна студія з акцентом на стерильність, деталізацію
              та природну естетику. Покриття, зміцнення, дизайн і корекція
              форми нігтів — все, щоб руки виглядали дорого кожен день.
            </p>
          </div>

          <HeroCTA />
          <HeroStats />
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

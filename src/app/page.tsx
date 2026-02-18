import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { PricesSection } from "@/components/PricesSection";
import { Gallery } from "@/components/Gallery";
import { FaqSection } from "@/components/FaqSection";
import { BookingSection } from "@/components/BookingSection";
import { LocationSection } from "@/components/LocationSection";
import { Footer } from "@/components/Footer";

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Скільки коштує манікюр у Святопетрівському?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Манікюр без покриття — від 600 грн, манікюр з гель-лаком — від 900 грн, зміцнення нігтьової пластини — від 300 грн. Дизайн розраховується індивідуально від 30 грн/ніготь.",
      },
    },
    {
      "@type": "Question",
      name: "Як записатись на манікюр онлайн?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Заповніть форму запису на сайті nailflow.beauty: оберіть послугу, зручну дату та час. Після відправки форми майстер підтвердить запис у Telegram або Viber протягом кількох годин.",
      },
    },
    {
      "@type": "Question",
      name: "Скільки тримається гель-лак?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "При дбайливому носінні покриття гель-лаком преміум якості тримається 3–4 тижні без сколів.",
      },
    },
    {
      "@type": "Question",
      name: "Чи є стерилізація інструментів?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Так, весь металевий інструмент проходить повний цикл дезінфекції та стерилізації. Одноразові матеріали використовуються лише один раз.",
      },
    },
    {
      "@type": "Question",
      name: "Де знаходиться студія манікюру?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Студія NailFlow розташована за адресою: с. Святопетрівське, вул. Теплична 48, Київська область.",
      },
    },
    {
      "@type": "Question",
      name: "Який графік роботи студії?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Студія працює понеділок–субота з 09:00 до 20:00. У неділю — за попередньою домовленістю. Запис обов'язковий.",
      },
    },
  ],
};

export default function Home() {
  return (
    <div className="min-h-screen min-w-0 overflow-x-hidden text-neutral-900">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />
      <Header />
      <main className="min-w-0 overflow-x-hidden">
        <HeroSection />
        <ServicesSection />
        <PricesSection />
        <Gallery />
        <FaqSection />
        <BookingSection />
        <LocationSection />
      </main>
      <Footer />
    </div>
  );
}


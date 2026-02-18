import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { PricesSection } from "@/components/PricesSection";
import { Gallery } from "@/components/Gallery";
import { BookingSection } from "@/components/BookingSection";
import { LocationSection } from "@/components/LocationSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen min-w-0 overflow-x-hidden text-neutral-900">
      <Header />
      <main className="min-w-0 overflow-x-hidden">
        <HeroSection />
        <ServicesSection />
        <PricesSection />
        <Gallery />
        <BookingSection />
        <LocationSection />
      </main>
      <Footer />
    </div>
  );
}


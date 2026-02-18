import { AddressCard } from "@/components/location/AddressCard";
import { MapEmbed } from "@/components/location/MapEmbed";

export function LocationSection() {
  return (
    <section
      id="location"
      className="section-padding bg-white/70"
      aria-labelledby="location-title"
    >
      <div className="container-padded space-y-8">
        <div>
          <h2 id="location-title" className="section-title">
            Як нас знайти у Святопетрівському
          </h2>
          <p className="section-subtitle max-w-xl">
            Студія розташована у тихому районі Святопетрівського. Точну
            локацію та орієнтири ви отримаєте після підтвердження запису.
          </p>
        </div>

        <div className="grid min-w-0 items-stretch gap-6 sm:gap-8 lg:grid-cols-[0.9fr,1.1fr]">
          <AddressCard />
          <MapEmbed />
        </div>
      </div>
    </section>
  );
}

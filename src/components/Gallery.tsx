import { INSTAGRAM_URL } from "@/lib/constants";
import { GalleryItem } from "@/components/gallery/GalleryItem";
import type { GalleryImage } from "@/types";

const GALLERY_IMAGES: GalleryImage[] = [
  { src: "/gallery-1.jpg", alt: "Преміум манікюр з гель-лаком у пастельних тонах" },
  { src: "/gallery-2.jpg", alt: "Акуратний френч манікюр з природною формою" },
  { src: "/gallery-3.jpg", alt: "Мінімалістичний дизайн нігтів у ніжних відтінках" },
  { src: "/gallery-4.jpg", alt: "Елегантний манікюр з акцентами та декором" },
  { src: "/gallery-5.jpg", alt: "Класичний однотонний манікюр преміум якості" },
  { src: "/gallery-6.jpg", alt: "Сучасний дизайн манікюру з геометричними елементами" },
];

export function Gallery() {
  return (
    <section
      id="gallery"
      className="section-padding bg-white/70"
      aria-labelledby="gallery-title"
    >
      <div className="container-padded space-y-8">
        <div className="text-center">
          <h2 id="gallery-title" className="section-title">
            Галерея наших робіт
          </h2>
          <p className="section-subtitle mx-auto max-w-2xl">
            Кожен манікюр — це увага до деталей, ідеальна форма та стійке
            покриття. Подивіться на приклади робіт, щоб зрозуміти наш стиль та
            якість.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
          {GALLERY_IMAGES.map((img, index) => (
            <GalleryItem key={img.src} {...img} index={index} />
          ))}
        </div>

        <div className="text-center">
          <p className="text-xs text-neutral-600 sm:text-sm">
            Більше фото та актуальні роботи у нашому{" "}
            <a
              href={INSTAGRAM_URL}
              className="font-medium text-neutral-900 underline-offset-2 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

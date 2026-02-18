"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const galleryImages = [
  {
    src: "/gallery-1.jpg",
    alt: "Преміум манікюр з гель-лаком у пастельних тонах",
  },
  {
    src: "/gallery-2.jpg",
    alt: "Акуратний френч манікюр з природною формою",
  },
  {
    src: "/gallery-3.jpg",
    alt: "Мінімалістичний дизайн нігтів у ніжних відтінках",
  },
  {
    src: "/gallery-4.jpg",
    alt: "Елегантний манікюр з акцентами та декором",
  },
  {
    src: "/gallery-5.jpg",
    alt: "Класичний однотонний манікюр преміум якості",
  },
  {
    src: "/gallery-6.jpg",
    alt: "Сучасний дизайн манікюру з геометричними елементами",
  },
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
          <p className="section-subtitle max-w-2xl mx-auto">
            Кожен манікюр — це увага до деталей, ідеальна форма та стійке
            покриття. Подивіться на приклади робіт, щоб зрозуміти наш стиль та
            якість.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
          {galleryImages.map((img, idx) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-neutral-100"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = "none";
                  if (target.parentElement) {
                    target.parentElement.innerHTML = `
                      <div class="flex h-full items-center justify-center bg-gradient-to-br from-[#f7e9f2] via-[#e6dde8] to-[#f0f0f0]">
                        <div class="text-center px-4">
                          <div class="text-4xl mb-2">💅</div>
                          <p class="text-xs text-neutral-600">Фото роботи</p>
                        </div>
                      </div>
                    `;
                  }
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-xs sm:text-sm text-neutral-600">
            Більше фото та актуальні роботи у нашому{" "}
            <a
              href={process.env.NEXT_PUBLIC_INSTAGRAM || "#"}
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

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ImageSkeleton } from "@/components/hero/ImageSkeleton";
import { ImageErrorFallback } from "@/components/hero/ImageErrorFallback";
import { ImageOverlayCaption } from "@/components/hero/ImageOverlayCaption";

const HERO_IMAGE_ANIMATION = {
  initial: { opacity: 0, y: 40, scale: 0.96 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.8, ease: [0.19, 1, 0.22, 1] as const },
};

export function HeroVisual() {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <motion.div
      {...HERO_IMAGE_ANIMATION}
      className="relative min-w-0 overflow-hidden sm:overflow-visible"
    >
      <div className="absolute -inset-4 rounded-[32px] bg-linear-to-tr from-[#f7e9f2] via-[#f0eef9] to-[#ececec] opacity-70 blur-3xl sm:-inset-8" />
      <div className="relative glass-panel overflow-hidden">
        <div className="relative h-80 w-full aspect-4/5">
          {!loaded && !error && <ImageSkeleton />}
          {error && <ImageErrorFallback />}
          {!error && (
            <Image
              src="/images/hero-manicure.jpg"
              alt="Преміум манікюр у Святопетрівському — акуратні природні нігті в пастельних тонах"
              fill
              priority
              className={`object-cover transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
              onLoad={() => setLoaded(true)}
              onError={() => setError(true)}
            />
          )}
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/25 via-black/5 to-transparent" />
          <ImageOverlayCaption />
        </div>
      </div>
    </motion.div>
  );
}


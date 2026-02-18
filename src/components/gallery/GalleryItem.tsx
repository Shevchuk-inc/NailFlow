"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { GalleryImageFallback } from "@/components/gallery/GalleryImageFallback";
import type { GalleryImage } from "@/types";

type GalleryItemProps = GalleryImage & { index: number };

export function GalleryItem({ src, alt, index }: GalleryItemProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-neutral-100"
    >
      {hasError ? (
        <GalleryImageFallback />
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          onError={() => setHasError(true)}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </motion.div>
  );
}

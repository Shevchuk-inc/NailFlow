"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export function HeroVisual() {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
      className="relative min-w-0 overflow-hidden sm:overflow-visible"
    >
      <div className="absolute -inset-4 sm:-inset-8 rounded-[32px] bg-linear-to-tr from-[#f7e9f2] via-[#f0eef9] to-[#ececec] opacity-70 blur-3xl" />
      <div className="relative glass-panel overflow-hidden">
        <div className="relative aspect-4/5 w-full h-80">
          {/* Skeleton shimmer — visible until image loads */}
          {!loaded && !error && (
            <div className="absolute inset-0 z-10 overflow-hidden bg-gradient-to-br from-[#f7e9f2] via-[#ede6ef] to-[#f0f0f0]">
              <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.8s_infinite] bg-gradient-to-r from-transparent via-white/50 to-transparent" />
              <div className="flex h-full items-center justify-center">
                <div className="text-center">
                  <div className="mx-auto h-12 w-12 rounded-full bg-white/40" />
                  <div className="mt-3 mx-auto h-3 w-28 rounded-full bg-white/40" />
                  <div className="mt-2 mx-auto h-2.5 w-20 rounded-full bg-white/30" />
                </div>
              </div>
            </div>
          )}

          {/* Error fallback */}
          {error && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-gradient-to-br from-[#f7e9f2] via-[#e6dde8] to-[#f0f0f0] p-8">
              <div className="text-center">
                <div className="text-6xl mb-4">💅</div>
                <p className="text-sm font-medium text-neutral-700">Преміум манікюр</p>
                <p className="text-xs text-neutral-500 mt-1">Святопетрівське</p>
              </div>
            </div>
          )}

          {!error && (
            <Image
              src="/images/hero-manicure.jpg"
              alt="Преміум манікюр у Святопетрівському — акуратні природні нігті в пастельних тонах"
              fill
              className={`object-cover transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
              priority
              onLoad={() => setLoaded(true)}
              onError={() => setError(true)}
            />
          )}
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/25 via-black/5 to-transparent" />
          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between text-xs sm:text-sm text-white">
            <div>
              <p className="font-medium tracking-tight">
                Натуральна естетика &amp; деталі
              </p>
              <p className="text-white/80 mt-1">
                Робота виконується в три етапи: підготовка, ідеальна лінія
                покриття та фінішний блиск.
              </p>
            </div>
            <div className="rounded-2xl bg-white/15 px-3 py-2 backdrop-blur">
              <p className="text-[11px] uppercase tracking-[0.12em]">
                тривалість
              </p>
              <p className="text-sm font-medium">1,5–2 години</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}


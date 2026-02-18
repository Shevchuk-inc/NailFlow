"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
      className="relative min-w-0 overflow-hidden sm:overflow-visible"
    >
      <div className="absolute -inset-4 sm:-inset-8 rounded-[32px] bg-linear-to-tr from-[#f7e9f2] via-[#f0eef9] to-[#ececec] opacity-70 blur-3xl" />
      <div className="relative glass-panel overflow-hidden">
        <div className="relative aspect-4/5 w-full">
          <Image
            src="/hero-manicure.jpg"
            alt="Преміум манікюр у Святопетрівському — акуратні природні нігті в пастельних тонах"
            fill
            className="object-cover"
            priority
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = "none";
              const parent = target.parentElement?.parentElement;
              if (parent) {
                parent.innerHTML = `
                  <div class="flex h-full items-center justify-center bg-gradient-to-br from-[#f7e9f2] via-[#e6dde8] to-[#f0f0f0] p-8">
                    <div class="text-center">
                      <div class="text-6xl mb-4">💅</div>
                      <p class="text-sm font-medium text-neutral-700">Преміум манікюр</p>
                      <p class="text-xs text-neutral-500 mt-1">Святопетрівське</p>
                    </div>
                  </div>
                `;
              }
            }}
          />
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


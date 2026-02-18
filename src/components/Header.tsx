"use client";

import { Logo } from "@/components/Logo";
import { scrollToId } from "@/lib/constants";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/50 bg-white/70 backdrop-blur-xl">
      <div className="container-padded flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 flex-shrink-0">
            <Logo />
          </div>
          <div className="flex flex-col text-xs sm:text-sm leading-tight">
            <span className="font-semibold tracking-tight text-neutral-900">
              Манікюр Святопетрівське
            </span>
            <span className="text-neutral-500 text-[10px] sm:text-xs">
              преміум студія манікюру
            </span>
          </div>
        </div>
        <nav className="hidden items-center gap-6 text-xs sm:flex sm:text-sm text-neutral-700">
          <button
            type="button"
            onClick={() => scrollToId("services")}
            className="cursor-pointer hover:text-neutral-950 transition"
          >
            Послуги
          </button>
          <button
            type="button"
            onClick={() => scrollToId("gallery")}
            className="cursor-pointer hover:text-neutral-950 transition"
          >
            Галерея
          </button>
          <button
            type="button"
            onClick={() => scrollToId("prices")}
            className="cursor-pointer hover:text-neutral-950 transition"
          >
            Ціни
          </button>
          <button
            type="button"
            onClick={() => scrollToId("location")}
            className="cursor-pointer hover:text-neutral-950 transition"
          >
            Адреса
          </button>
        </nav>
        <button
          type="button"
          onClick={() => scrollToId("booking")}
          className="sm:hidden primary-button h-9 px-4 text-xs cursor-pointer"
        >
          Запис
        </button>
      </div>
    </header>
  );
}

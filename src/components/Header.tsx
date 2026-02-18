"use client";

import { scrollToId } from "@/lib/constants";
import { BrandIdentity } from "@/components/header/BrandIdentity";
import { NavLink } from "@/components/header/NavLink";

const NAV_ITEMS = [
  { label: "Послуги", sectionId: "services" },
  { label: "Галерея", sectionId: "gallery" },
  { label: "Ціни", sectionId: "prices" },
  { label: "Адреса", sectionId: "location" },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/50 bg-white/70 backdrop-blur-xl">
      <div className="container-padded flex h-16 items-center justify-between gap-4">
        <BrandIdentity />

        <nav
          className="hidden items-center gap-6 text-xs text-neutral-700 sm:flex sm:text-sm"
          aria-label="Навігація"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.sectionId} {...item} />
          ))}
        </nav>

        <button
          type="button"
          onClick={() => scrollToId("booking")}
          className="primary-button h-9 px-4 text-xs sm:hidden"
        >
          Запис
        </button>
      </div>
    </header>
  );
}

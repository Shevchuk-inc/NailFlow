"use client";

import { scrollToId } from "@/lib/constants";

type NavLinkProps = {
  label: string;
  sectionId: string;
};

export function NavLink({ label, sectionId }: NavLinkProps) {
  return (
    <button
      type="button"
      onClick={() => scrollToId(sectionId)}
      className="cursor-pointer transition hover:text-neutral-950"
    >
      {label}
    </button>
  );
}

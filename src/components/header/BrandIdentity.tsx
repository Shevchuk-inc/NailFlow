import { Logo } from "@/components/Logo";

export function BrandIdentity() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative h-10 w-10 flex-shrink-0">
        <Logo />
      </div>
      <div className="flex flex-col leading-tight text-xs sm:text-sm">
        <span className="font-semibold tracking-tight text-neutral-900">
          Манікюр Святопетрівське
        </span>
        <span className="text-[10px] text-neutral-500 sm:text-xs">
          преміум студія манікюру
        </span>
      </div>
    </div>
  );
}

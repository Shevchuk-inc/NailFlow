export function ImageOverlayCaption() {
  return (
    <div className="absolute inset-x-4 bottom-4 flex items-end justify-between text-xs text-white sm:text-sm">
      <div>
        <p className="font-medium tracking-tight">Натуральна естетика &amp; деталі</p>
        <p className="mt-1 text-white/80">
          Робота виконується в три етапи: підготовка, ідеальна лінія покриття та
          фінішний блиск.
        </p>
      </div>
      <div className="rounded-2xl bg-white/15 px-3 py-2 backdrop-blur">
        <p className="text-[11px] uppercase tracking-[0.12em]">тривалість</p>
        <p className="text-sm font-medium">1,5–2 години</p>
      </div>
    </div>
  );
}

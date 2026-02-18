const STUDIO_NAME = "Манікюр Святопетрівське";

function CopyrightNotice() {
  const year = new Date().getFullYear();
  return (
    <p>
      &copy; {year} {STUDIO_NAME}. Усі права захищені.
    </p>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/60 bg-white/80">
      <div className="container-padded flex flex-col gap-3 py-6 text-[11px] text-neutral-600 sm:flex-row sm:items-center sm:justify-between sm:text-xs">
        <CopyrightNotice />
        <p>
          Оптимізовано під пошуковий запит{" "}
          <strong>«манікюр святопетрівське»</strong>.
        </p>
      </div>
    </footer>
  );
}

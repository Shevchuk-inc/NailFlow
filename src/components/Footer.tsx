export function Footer() {
  return (
    <footer className="border-t border-white/60 bg-white/80">
      <div className="container-padded flex flex-col gap-3 py-6 text-[11px] sm:flex-row sm:items-center sm:justify-between sm:text-xs text-neutral-600">
        <p>
          © {new Date().getFullYear()} Манікюр Святопетрівське. Усі права
          захищені.
        </p>
        <p>
          Оптимізовано під пошуковий запит{" "}
          <strong>«манікюр святопетрівське»</strong>.
        </p>
      </div>
    </footer>
  );
}

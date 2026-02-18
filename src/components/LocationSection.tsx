export function LocationSection() {
  return (
    <section
      id="location"
      className="section-padding bg-white/70"
      aria-labelledby="location-title"
    >
      <div className="container-padded space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="location-title" className="section-title">
              Як нас знайти у Святопетрівському
            </h2>
            <p className="section-subtitle max-w-xl">
              Студія розташована у тихому районі Святопетрівського. Точну
              локацію та орієнтири ви отримаєте після підтвердження запису.
            </p>
          </div>
        </div>

        <div className="grid min-w-0 gap-6 sm:gap-8 lg:grid-cols-[0.9fr,1.1fr] items-stretch">
          <div className="space-y-4 text-sm text-neutral-700">
            <div className="glass-panel p-5 sm:p-6 space-y-3">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-neutral-500">
                  Адреса студії
                </p>
                <p className="mt-1 text-base font-semibold text-neutral-900">
                  Україна, Київська область,
                  <br />
                  с. Святопетрівське, вул. Теплична 48
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-neutral-500">
                  Графік роботи
                </p>
                <p className="mt-1">
                  Пн–Сб: 09:00–20:00
                  <br />
                  Нд — за попередньою домовленістю
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-neutral-600">
              Після запису ви отримаєте детальну геолокацію, фото входу та
              під&apos;їздів, щоб легко знайти студію з першого разу.
            </p>
          </div>

          <div className="glass-panel overflow-hidden h-[320px] sm:h-[380px]">
            <iframe
              title="Карта локації студії манікюру у Святопетрівському"
              src="https://www.google.com/maps?q=50.34675,30.32085&hl=uk&z=15&output=embed"
              loading="lazy"
              className="h-full w-full border-0"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

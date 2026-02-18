import { PHONE_NUMBER, VIBER_DEEPLINK, TELEGRAM_LINK } from "@/lib/constants";

export function ContactAside() {
  return (
    <aside className="space-y-5 rounded-3xl border border-neutral-100 bg-white p-6 shadow-sm sm:p-7 lg:p-8">
      <p className="text-xs uppercase tracking-[0.16em] text-neutral-500">
        Контакти
      </p>
      <div className="space-y-3 text-xs text-neutral-700 sm:text-sm">
        <div>
          <p className="font-medium text-neutral-900">Телефон</p>
          <a
            href={`tel:${PHONE_NUMBER}`}
            className="mt-1 inline-flex items-center gap-2 text-neutral-700 hover:text-neutral-950"
          >
            {PHONE_NUMBER}
          </a>
        </div>
        <div>
          <p className="font-medium text-neutral-900">Чати</p>
          <div className="mt-1 flex flex-wrap gap-3">
            <a
              href={VIBER_DEEPLINK}
              className="gradient-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-neutral-900 shadow-sm transition hover:shadow-md"
            >
              Viber
            </a>
            <a
              href={TELEGRAM_LINK}
              className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white/80 px-4 py-2 text-xs font-medium text-neutral-800 shadow-sm transition hover:bg-white"
            >
              Telegram
            </a>
          </div>
          <p className="mt-2 text-[11px] text-neutral-500">
            Натисніть, щоб відкрити чат із майстром та надіслати фото чи
            запитання.
          </p>
        </div>
      </div>
    </aside>
  );
}

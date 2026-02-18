import { STUDIO_ADDRESS, WORKING_HOURS } from "@/lib/constants";

export function AddressCard() {
  return (
    <div className="space-y-4 text-sm text-neutral-700">
      <div className="glass-panel space-y-3 p-5 sm:p-6">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-neutral-500">
            Адреса студії
          </p>
          <p className="mt-1 text-base font-semibold text-neutral-900">
            Україна, Київська область,
            <br />
            {STUDIO_ADDRESS}
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-neutral-500">
            Графік роботи
          </p>
          <p className="mt-1">
            {WORKING_HOURS.weekdays}
            <br />
            {WORKING_HOURS.sunday}
          </p>
        </div>
      </div>
      <p className="text-xs text-neutral-600 sm:text-sm">
        Після запису ви отримаєте детальну геолокацію, фото входу та
        під&apos;їздів, щоб легко знайти студію з першого разу.
      </p>
    </div>
  );
}

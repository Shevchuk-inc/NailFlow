"use client";

import { useActionState, useState } from "react";
import { submitBooking } from "@/app/actions";
import { PHONE_NUMBER, VIBER_DEEPLINK, TELEGRAM_LINK } from "@/lib/constants";
import { CustomDatePicker } from "@/components/CustomDatePicker";
import { CustomSelect } from "@/components/CustomSelect";

const initialBookingState = { success: false, message: "" };

const TIME_SLOTS = [
  "12:00", "13:00", "14:00", "15:00",
  "16:00", "17:00", "18:00", "19:00", "20:00",
];

const SERVICES = [
  "Манікюр + покриття",
  "Манікюр без покриття",
  "Зміцнення / вирівнювання",
  "Дизайн / спецзапит",
];

function formatDatetime(date: string, time: string) {
  if (!date && !time) return "";
  if (!date) return time;
  if (!time) return date;
  const [y, m, d] = date.split("-");
  return `${d}.${m}.${y} ${time}`;
}

function BookingForm() {
  const [state, formAction] = useActionState(
    submitBooking,
    initialBookingState
  );
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [service, setService] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate(data: FormData): Record<string, string> {
    const errs: Record<string, string> = {};
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    if (!name) errs.name = "Вкажіть ваше ім'я";
    if (!phone) errs.phone = "Вкажіть номер телефону";
    else if (!/^[\d\s\+\-\(\)]{7,15}$/.test(phone)) errs.phone = "Невірний формат номера";
    return errs;
  }

  function handleSubmit(formData: FormData) {
    const errs = validate(formData);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    formAction(formData);
  }

  return (
    <form
      action={handleSubmit}
      className="mt-8 rounded-3xl border border-neutral-100 bg-white p-5 sm:p-6 lg:p-7 space-y-5 shadow-sm"
    >
      <p className="text-xs sm:text-sm text-neutral-600 rounded-xl bg-neutral-50 border border-neutral-100 px-3 py-2.5">
        Заявка надсилається <strong>майстру студії</strong> через цей сайт.
        Майстер зв&apos;яжеться з вами для підтвердження зручного часу.
      </p>
      {state?.message && (
        <p
          className={`text-sm rounded-xl px-3 py-2.5 ${
            state.success
              ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
              : "bg-red-50 text-red-800 border border-red-200"
          }`}
          role="alert"
        >
          {state.message}
        </p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="name"
            className="block text-xs font-medium text-neutral-800"
          >
            Ім&apos;я *
          </label>
          <input
            id="name"
            name="name"
            className={`w-full rounded-xl border bg-white/90 px-3.5 py-2.5 text-sm text-neutral-900 shadow-sm outline-none transition ${
              errors.name
                ? "border-red-400 focus:border-red-500"
                : "border-neutral-200 focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900/60"
            }`}
            placeholder="Як до вас звертатися"
            onChange={() => errors.name && setErrors(e => ({ ...e, name: "" }))}
          />
          {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
        </div>
        <div className="space-y-1.5">
          <label
            htmlFor="phone"
            className="block text-xs font-medium text-neutral-800"
          >
            Телефон *
          </label>
          <input
            id="phone"
            name="phone"
            className={`w-full rounded-xl border bg-white/90 px-3.5 py-2.5 text-sm text-neutral-900 shadow-sm outline-none transition ${
              errors.phone
                ? "border-red-400 focus:border-red-500"
                : "border-neutral-200 focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900/60"
            }`}
            placeholder="+380..."
            onChange={() => errors.phone && setErrors(e => ({ ...e, phone: "" }))}
          />
          {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-neutral-800">
            Бажана послуга
          </label>
          <CustomSelect
            options={SERVICES}
            value={service}
            onChange={setService}
            placeholder="Оберіть варіант"
          />
          <input type="hidden" name="service" value={service} />
        </div>
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-neutral-800">
            Бажана дата
          </label>
          <CustomDatePicker value={selectedDate} onChange={setSelectedDate} />
        </div>
      </div>
      <div className="space-y-2">
        <p className="block text-xs font-medium text-neutral-800">Бажаний час</p>
        <div className="flex flex-wrap gap-2">
          {TIME_SLOTS.map((slot) => (
            <button
              key={slot}
              type="button"
              onClick={() => setSelectedTime(selectedTime === slot ? "" : slot)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
                selectedTime === slot
                  ? "border-neutral-900 bg-neutral-900 text-white shadow-sm"
                  : "border-neutral-200 bg-white/90 text-neutral-700 hover:border-neutral-400 hover:bg-neutral-50"
              }`}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>
      <input
        type="hidden"
        name="datetime"
        value={formatDatetime(selectedDate, selectedTime)}
      />
      <div className="space-y-1.5">
        <label
          htmlFor="comment"
          className="block text-xs font-medium text-neutral-800"
        >
          Коментар
        </label>
        <textarea
          id="comment"
          name="comment"
          rows={3}
          className="w-full rounded-xl border border-neutral-200 bg-white/90 px-3.5 py-2.5 text-sm text-neutral-900 shadow-sm outline-none transition focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900/60 resize-none"
          placeholder="Опишіть стан нігтів, побажання по довжині та формі. За бажанням — вставте посилання на фото."
        />
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="primary-button w-full sm:w-auto cursor-pointer"
        >
          Надіслати заявку в студію
        </button>
        <p className="text-[11px] text-neutral-500">
          Надсилаючи форму, ви погоджуєтеся на зв&apos;язок по телефону або
          у месенджері для підтвердження запису.
        </p>
      </div>
    </form>
  );
}

export function BookingSection() {
  return (
    <section
      id="booking"
      className="section-padding"
      aria-labelledby="booking-title"
    >
      <div className="container-padded grid min-w-0 gap-8 sm:gap-10 lg:grid-cols-[1.1fr,0.9fr] items-start">
        <div>
          <h2 id="booking-title" className="section-title">
            Залиште заявку на запис
          </h2>
          <p className="section-subtitle">
            Заповніть кілька полів — та отримайте відповідь з підтвердженням
            часу та детальної вартості. Це не зобов&apos;язує до запису, доки
            ви не підтвердите зручний варіант.
          </p>
          <BookingForm />
        </div>

        <aside className="rounded-3xl border border-neutral-100 bg-white p-6 sm:p-7 lg:p-8 space-y-5 shadow-sm">
          <p className="text-xs uppercase tracking-[0.16em] text-neutral-500">
            Контакти
          </p>
          <div className="space-y-3 text-xs sm:text-sm text-neutral-700">
            <div>
              <p className="font-medium text-neutral-900">Телефон</p>
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="mt-1 inline-flex items-center gap-2 text-neutral-700 hover:text-neutral-950"
              >
                <span>{PHONE_NUMBER}</span>
              </a>
            </div>
            <div>
              <p className="font-medium text-neutral-900">Чати</p>
              <div className="mt-1 flex flex-wrap gap-3">
                <a
                  href={VIBER_DEEPLINK}
                  className="gradient-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-neutral-900 shadow-sm hover:shadow-md transition"
                >
                  Viber
                </a>
                <a
                  href={TELEGRAM_LINK}
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white/80 px-4 py-2 text-xs font-medium text-neutral-800 shadow-sm hover:bg-white transition"
                >
                  Telegram
                </a>
              </div>
              <p className="mt-2 text-[11px] text-neutral-500">
                Натисніть, щоб відкрити чат із майстром та надіслати фото
                чи запитання.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

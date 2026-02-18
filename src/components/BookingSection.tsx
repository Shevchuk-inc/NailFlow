"use client";

import { useActionState, useState } from "react";
import { submitBooking } from "@/app/actions";
import { PHONE_NUMBER, VIBER_DEEPLINK, TELEGRAM_LINK } from "@/lib/constants";

const initialBookingState = { success: false, message: "" };

const TIME_SLOTS = [
  "12:00", "13:00", "14:00", "15:00",
  "16:00", "17:00", "18:00", "19:00", "20:00",
];

function getTodayStr() {
  return new Date().toISOString().split("T")[0];
}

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

  return (
    <form
      action={formAction}
      className="mt-8 glass-panel p-5 sm:p-6 lg:p-7 space-y-5"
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
            required
            className="w-full rounded-xl border border-neutral-200 bg-white/90 px-3.5 py-2.5 text-sm text-neutral-900 shadow-sm outline-none transition focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900/60"
            placeholder="Як до вас звертатися"
          />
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
            required
            className="w-full rounded-xl border border-neutral-200 bg-white/90 px-3.5 py-2.5 text-sm text-neutral-900 shadow-sm outline-none transition focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900/60"
            placeholder="+380..."
          />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="service"
            className="block text-xs font-medium text-neutral-800"
          >
            Бажана послуга
          </label>
          <select
            id="service"
            name="service"
            className="w-full rounded-xl border border-neutral-200 bg-white/90 px-3.5 py-2.5 text-sm text-neutral-900 shadow-sm outline-none transition focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900/60"
            defaultValue=""
          >
            <option value="" disabled>
              Оберіть варіант
            </option>
            <option value="Манікюр + покриття">Манікюр + покриття</option>
            <option value="Манікюр без покриття">Манікюр без покриття</option>
            <option value="Зміцнення / вирівнювання">
              Зміцнення / вирівнювання
            </option>
            <option value="Дизайн / спецзапит">Дизайн / спецзапит</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label
            htmlFor="date"
            className="block text-xs font-medium text-neutral-800"
          >
            Бажана дата
          </label>
          <input
            id="date"
            type="date"
            min={getTodayStr()}
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-full rounded-xl border border-neutral-200 bg-white/90 px-3.5 py-2.5 text-sm text-neutral-900 shadow-sm outline-none transition focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900/60"
          />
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

        <aside className="glass-panel p-6 sm:p-7 lg:p-8 space-y-5">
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

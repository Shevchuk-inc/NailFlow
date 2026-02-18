"use client";

import { useActionState, useState, useCallback } from "react";
import { submitBooking } from "@/app/actions";
import { SERVICES } from "@/lib/constants";
import { validateBookingFields, hasErrors } from "@/lib/validation";
import { CustomDatePicker } from "@/components/CustomDatePicker";
import { CustomSelect } from "@/components/CustomSelect";
import { FormField } from "@/components/ui/FormField";
import { TextInput } from "@/components/ui/TextInput";
import { BookingStatusAlert } from "@/components/booking/BookingStatusAlert";
import { TimeSlotPicker } from "@/components/booking/TimeSlotPicker";
import type { BookingState } from "@/types";

const INITIAL_STATE: BookingState = { success: false, message: "" };

type FieldErrors = Record<string, string>;

function formatDatetime(date: string, time: string): string {
  if (!date && !time) return "";
  if (!date) return time;
  if (!time) return date;
  const [y, m, d] = date.split("-");
  return `${d}.${m}.${y} ${time}`;
}

export function BookingForm() {
  const [state, formAction] = useActionState(submitBooking, INITIAL_STATE);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [service, setService] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const clearFieldError = useCallback(
    (field: string) =>
      setErrors((prev) => {
        if (!prev[field]) return prev;
        const next = { ...prev };
        delete next[field];
        return next;
      }),
    []
  );

  const handleSubmit = useCallback(
    (formData: FormData) => {
      const name = String(formData.get("name") ?? "").trim();
      const phone = String(formData.get("phone") ?? "").trim();
      const fieldErrors = validateBookingFields(name, phone);
      if (hasErrors(fieldErrors)) {
        setErrors(fieldErrors);
        return;
      }
      setErrors({});
      setSubmitted(true);
      formAction(formData);
    },
    [formAction]
  );

  return (
    <form
      action={handleSubmit}
      className="mt-8 space-y-5 rounded-3xl border border-neutral-100 bg-white p-5 shadow-sm sm:p-6 lg:p-7"
    >
      <p className="rounded-xl border border-neutral-100 bg-neutral-50 px-3 py-2.5 text-xs text-neutral-600 sm:text-sm">
        Заявка надсилається <strong>майстру студії</strong> через цей сайт.
        Майстер зв&apos;яжеться з вами для підтвердження зручного часу.
      </p>

      <BookingStatusAlert state={state} />

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="name" label="Ім'я" required error={errors.name}>
          <TextInput
            id="name"
            name="name"
            placeholder="Як до вас звертатися"
            hasError={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            onChange={() => clearFieldError("name")}
          />
        </FormField>

        <FormField id="phone" label="Телефон" required error={errors.phone}>
          <TextInput
            id="phone"
            name="phone"
            placeholder="+380..."
            hasError={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            onChange={() => clearFieldError("phone")}
          />
        </FormField>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="service" label="Бажана послуга">
          <CustomSelect
            options={SERVICES}
            value={service}
            onChange={setService}
            placeholder="Оберіть варіант"
          />
          <input type="hidden" name="service" value={service} />
        </FormField>

        <FormField id="date" label="Бажана дата">
          <CustomDatePicker value={selectedDate} onChange={setSelectedDate} />
        </FormField>
      </div>

      <TimeSlotPicker selected={selectedTime} onSelect={setSelectedTime} />

      <input
        type="hidden"
        name="datetime"
        value={formatDatetime(selectedDate, selectedTime)}
      />

      <FormField id="comment" label="Коментар">
        <textarea
          id="comment"
          name="comment"
          rows={3}
          className="w-full resize-none rounded-xl border border-neutral-200 bg-white/90 px-3.5 py-2.5 text-sm text-neutral-900 shadow-sm outline-none transition focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900/60"
          placeholder="Опишіть стан нігтів, побажання по довжині та формі. За бажанням — вставте посилання на фото."
        />
      </FormField>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={submitted}
          className="primary-button w-full disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        >
          {submitted ? "Заявку надіслано…" : "Надіслати заявку в студію"}
        </button>
        <p className="text-[11px] text-neutral-500">
          Надсилаючи форму, ви погоджуєтеся на зв&apos;язок по телефону або
          у месенджері для підтвердження запису.
        </p>
      </div>
    </form>
  );
}

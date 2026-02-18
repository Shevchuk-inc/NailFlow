"use server";

import { sendBookingToTelegram } from "@/lib/telegram";
import { validateBookingFields, hasErrors } from "@/lib/validation";
import type { BookingState } from "@/types";

function extractFormData(formData: FormData) {
  const get = (key: string) => String(formData.get(key) ?? "").trim();
  return {
    name: get("name"),
    phone: get("phone"),
    service: get("service"),
    datetime: get("datetime"),
    comment: get("comment"),
  };
}

export async function submitBooking(
  _prevState: BookingState | null,
  formData: FormData
): Promise<BookingState> {
  const data = extractFormData(formData);
  const errors = validateBookingFields(data.name, data.phone);

  if (hasErrors(errors)) {
    return { success: false, message: "Вкажіть ім'я та телефон." };
  }

  try {
    await sendBookingToTelegram(data);
  } catch (error) {
    console.error("Помилка надсилання в Telegram:", error);
  }

  return {
    success: true,
    message: "Заявку надіслано! Майстер зв'яжеться з вами найближчим часом.",
  };
}

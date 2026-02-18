import { NextResponse } from "next/server";
import { sendBookingToTelegram } from "@/lib/telegram";
import { validateBookingFields, hasErrors } from "@/lib/validation";
import type { BookingFormData } from "@/types";

type BookingPayload = Partial<Omit<BookingFormData, "datetime"> & { preferredTime: string }>;

function parsePayload(body: BookingPayload): BookingFormData {
  const str = (v: unknown) => String(v ?? "").trim();
  return {
    name: str(body.name),
    phone: str(body.phone),
    service: str(body.service),
    datetime: str(body.preferredTime),
    comment: str(body.comment),
  };
}

export async function POST(request: Request) {
  const body = (await request.json()) as BookingPayload;
  const data = parsePayload(body);
  const errors = validateBookingFields(data.name, data.phone);

  if (hasErrors(errors)) {
    return NextResponse.json(
      { ok: false, error: "Ім'я та телефон є обов'язковими" },
      { status: 400 }
    );
  }

  try {
    await sendBookingToTelegram(data);
  } catch (error) {
    console.error("Помилка надсилання в Telegram:", error);
    return NextResponse.json({ ok: false, error: "Помилка сервера" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}

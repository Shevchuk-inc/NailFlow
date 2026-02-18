import { NextResponse } from "next/server";

type BookingPayload = {
  name: string;
  phone: string;
  service?: string;
  preferredTime?: string;
  comment?: string;
};

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<BookingPayload>;

  const name = String(body.name || "").trim();
  const phone = String(body.phone || "").trim();
  const service = String(body.service || "").trim();
  const preferredTime = String(body.preferredTime || "").trim();
  const comment = String(body.comment || "").trim();

  if (!name || !phone) {
    return NextResponse.json(
      { ok: false, error: "Ім'я та телефон є обов'язковими" },
      { status: 400 },
    );
  }

  const textLines = [
    "Нова заявка на манікюр зі сайту:",
    `Ім'я: ${name}`,
    `Телефон/Viber: ${phone}`,
    service && `Послуга: ${service}`,
    preferredTime && `Бажаний час: ${preferredTime}`,
    comment && `Коментар: ${comment}`,
  ].filter(Boolean);

  const messageText = textLines.join("\n");

  // === VIBER INTEGRATION (чернетка для продакшену) ===
  // Для реальної автоматичної відправки в Viber вам знадобиться:
  // 1) Зареєструвати Viber Bot / Business Messages та отримати token
  // 2) Дізнатися Viber ID одержувача (майстра)
  //
  // Приклад очікуваних змінних середовища у .env:
  // VIBER_BOT_TOKEN="your-token"
  // VIBER_RECEIVER_ID="user-or-subscriber-id"
  //
  // Нижче — приклад запиту до офіційного Viber Public Account API.

  const token = process.env.VIBER_BOT_TOKEN;
  const receiver = process.env.VIBER_RECEIVER_ID;

  if (token && receiver) {
    try {
      await fetch("https://chatapi.viber.com/pa/send_message", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Viber-Auth-Token": token,
        },
        body: JSON.stringify({
          receiver,
          type: "text",
          text: messageText,
        }),
      });
    } catch (error) {
      console.error("Помилка надсилання в Viber:", error);
      // Не падаємо для користувача — просто не відправляємо в Viber
    }
  } else {
    // Якщо інтеграцію не налаштовано — можна підключити email / логування
    console.log("[BOOKING]", messageText);
  }

  return NextResponse.json({ ok: true });
}


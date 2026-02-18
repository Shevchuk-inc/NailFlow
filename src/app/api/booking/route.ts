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

  // === TELEGRAM Bot API ===
  // Змінні середовища у .env.local:
  // TELEGRAM_BOT_TOKEN="7123456789:AAF..."  (з @BotFather)
  // TELEGRAM_CHAT_ID="123456789"            (ваш особистий chat_id)

  const tgToken = process.env.TELEGRAM_BOT_TOKEN;
  const tgChatId = process.env.TELEGRAM_CHAT_ID;

  if (tgToken && tgChatId) {
    try {
      await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: tgChatId,
          text: messageText,
        }),
      });
    } catch (error) {
      console.error("Помилка надсилання в Telegram:", error);
    }
  } else {
    console.log("[BOOKING]", messageText);
  }

  return NextResponse.json({ ok: true });
}


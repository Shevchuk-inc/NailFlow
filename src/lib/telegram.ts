import type { BookingFormData } from "@/types";

function buildBookingMessage(data: BookingFormData): string {
  const lines = [
    "Нова заявка на манікюр зі сайту:",
    `Ім'я: ${data.name}`,
    `Телефон: ${data.phone}`,
    data.service && `Послуга: ${data.service}`,
    data.datetime && `Бажаний час: ${data.datetime}`,
    data.comment && `Коментар: ${data.comment}`,
  ].filter(Boolean);

  return lines.join("\n");
}

export async function sendBookingToTelegram(data: BookingFormData): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  const text = buildBookingMessage(data);

  if (!token || !chatId) {
    console.log("[BOOKING]", text);
    return;
  }

  await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text }),
  });
}

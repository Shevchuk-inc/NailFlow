"use server";

export type BookingState = {
  success: boolean;
  message: string;
};

export async function submitBooking(
  _prevState: BookingState | null,
  formData: FormData
): Promise<BookingState> {
  const name = String(formData.get("name") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const service = String(formData.get("service") || "").trim();
  const preferredTime = String(formData.get("datetime") || "").trim();
  const comment = String(formData.get("comment") || "").trim();

  if (!name || !phone) {
    return {
      success: false,
      message: "Вкажіть ім'я та телефон.",
    };
  }

  const textLines = [
    "Нова заявка на манікюр зі сайту:",
    `Ім'я: ${name}`,
    `Телефон: ${phone}`,
    service && `Послуга: ${service}`,
    preferredTime && `Бажаний час: ${preferredTime}`,
    comment && `Коментар: ${comment}`,
  ].filter(Boolean);

  const messageText = textLines.join("\n");

  const tgToken = process.env.TELEGRAM_BOT_TOKEN;
  const tgChatId = process.env.TELEGRAM_CHAT_ID;

  if (tgToken && tgChatId) {
    try {
      await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: tgChatId, text: messageText }),
      });
    } catch (error) {
      console.error("Помилка надсилання в Telegram:", error);
    }
  } else {
    console.log("[BOOKING]", messageText);
  }

  return {
    success: true,
    message: "Заявку надіслано! Майстер зв'яжеться з вами найближчим часом.",
  };
}


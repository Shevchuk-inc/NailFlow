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
  const preferredTime = String(formData.get("time") || "").trim();
  const comment = String(formData.get("comment") || "").trim();

  if (!name || !phone) {
    return {
      success: false,
      message: "Вкажіть ім'я та телефон.",
    };
  }

  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "";
    const url = baseUrl ? `${baseUrl}/api/booking` : "/api/booking";

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        phone,
        service,
        preferredTime,
        comment,
      }),
    });

    if (!res.ok) {
      return {
        success: false,
        message: "Помилка відправки. Спробуйте ще раз або напишіть у Viber.",
      };
    }

    return {
      success: true,
      message:
        "Заявку надіслано майстру. Відповідь прийде у Viber на вказаний номер протягом дня.",
    };
  } catch {
    return {
      success: false,
      message: "Помилка з'єднання. Напишіть майстру у Viber або подзвоніть.",
    };
  }
}


export const PHONE_NUMBER = "+380XXXXXXXXX"; // TODO: замініть на реальний номер майстра

export const VIBER_DEEPLINK = `viber://chat?number=${encodeURIComponent(
  PHONE_NUMBER.replace("+", "")
)}`;

export const TELEGRAM_LINK = "https://t.me/username"; // TODO: за потреби оновити

export const INSTAGRAM_URL =
  process.env.NEXT_PUBLIC_INSTAGRAM ?? "#";

export const STUDIO_ADDRESS = "с. Святопетрівське, вул. Теплична 48";

export const STUDIO_COORDS = { lat: 50.34675, lng: 30.32085 } as const;

export const WORKING_HOURS = {
  weekdays: "Пн–Сб: 09:00–20:00",
  sunday: "Нд — за попередньою домовленістю",
} as const;

export const TIME_SLOTS = [
  "12:00", "13:00", "14:00", "15:00",
  "16:00", "17:00", "18:00", "19:00", "20:00",
] as const;

export const SERVICES = [
  "Манікюр + покриття",
  "Манікюр без покриття",
  "Зміцнення / вирівнювання",
  "Дизайн / спецзапит",
] as const;

export function scrollToId(id: string): void {
  if (typeof window === "undefined") return;
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export const PHONE_NUMBER = "+380XXXXXXXXX"; // TODO: замініть на реальний номер майстра
export const VIBER_DEEPLINK = `viber://chat?number=${encodeURIComponent(
  PHONE_NUMBER.replace("+", "")
)} `;
export const TELEGRAM_LINK = "https://t.me/username"; // TODO: за потреби оновити

export const scrollToId = (id: string) => {
  if (typeof window === "undefined") return;
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
};

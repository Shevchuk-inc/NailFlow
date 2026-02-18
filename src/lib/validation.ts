const PHONE_REGEX = /^[\d\s+\-()]{7,15}$/;

export type FieldErrors = Record<string, string>;

export function validateBookingFields(
  name: string,
  phone: string
): FieldErrors {
  const errors: FieldErrors = {};

  if (!name) errors.name = "Вкажіть ваше ім'я";
  if (!phone) errors.phone = "Вкажіть номер телефону";
  else if (!PHONE_REGEX.test(phone)) errors.phone = "Невірний формат номера";

  return errors;
}

export function hasErrors(errors: FieldErrors): boolean {
  return Object.keys(errors).length > 0;
}

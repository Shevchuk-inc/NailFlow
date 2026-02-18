import type { BookingState } from "@/types";

type BookingStatusAlertProps = {
  state: BookingState;
};

export function BookingStatusAlert({ state }: BookingStatusAlertProps) {
  if (!state.message) return null;
  return (
    <p
      role="alert"
      className={`rounded-xl border px-3 py-2.5 text-sm ${
        state.success
          ? "border-emerald-200 bg-emerald-50 text-emerald-800"
          : "border-red-200 bg-red-50 text-red-800"
      }`}
    >
      {state.message}
    </p>
  );
}

import { BookingForm } from "@/components/booking/BookingForm";
import { ContactAside } from "@/components/booking/ContactAside";

export function BookingSection() {
  return (
    <section
      id="booking"
      className="section-padding"
      aria-labelledby="booking-title"
    >
      <div className="container-padded grid min-w-0 items-start gap-8 sm:gap-10 lg:grid-cols-[1.1fr,0.9fr]">
        <div>
          <h2 id="booking-title" className="section-title">
            Залиште заявку на запис
          </h2>
          <p className="section-subtitle">
            Заповніть кілька полів — та отримайте відповідь з підтвердженням
            часу та детальної вартості. Це не зобов&apos;язує до запису, доки
            ви не підтвердите зручний варіант.
          </p>
          <BookingForm />
        </div>
        <ContactAside />
      </div>
    </section>
  );
}

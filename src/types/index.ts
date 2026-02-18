export type BookingFormData = {
  name: string;
  phone: string;
  service: string;
  datetime: string;
  comment: string;
};

export type BookingState = {
  success: boolean;
  message: string;
};

export type ServiceItem = {
  title: string;
  desc: string;
};

export type PriceItem = {
  name: string;
  desc: string;
  price: string;
};

export type GalleryImage = {
  src: string;
  alt: string;
};

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteName = "NailFlow — Преміум манікюр Святопетрівське";
const baseUrl = "https://nailflow.beauty";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Манікюр у Святопетрівському — запис онлайн | NailFlow",
    template: "%s | NailFlow",
  },
  description:
    "Преміум студія манікюру у Святопетрівському (Київська обл.). Апаратний манікюр, гель-лак, зміцнення нігтів, дизайн. Запис онлайн — вул. Теплична 48. Пн–Сб 09:00–20:00.",
  openGraph: {
    title: "Манікюр у Святопетрівському — запис онлайн | NailFlow",
    description:
      "Преміум студія манікюру у Святопетрівському. Стерильність, якісні матеріали, зручний онлайн-запис. Київська область, вул. Теплична 48.",
    url: baseUrl,
    siteName,
    locale: "uk_UA",
    type: "website",
    images: [
      {
        url: `${baseUrl}/images/hero-manicure.jpg`,
        width: 1200,
        height: 630,
        alt: "Преміум манікюр у Святопетрівському — студія NailFlow",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Манікюр у Святопетрівському — запис онлайн | NailFlow",
    description:
      "Преміум студія манікюру у Святопетрівському. Стерильність, якісні матеріали, зручний онлайн-запис.",
    images: [`${baseUrl}/images/hero-manicure.jpg`],
  },
  alternates: {
    canonical: baseUrl,
  },
  keywords: [
    "манікюр святопетрівське",
    "манікюр у святопетрівському",
    "манікюр київська область",
    "манікюр біля києва",
    "апаратний манікюр святопетрівське",
    "гель лак святопетрівське",
    "студія манікюру святопетрівське",
    "запис на манікюр онлайн",
    "манікюр теплична",
    "манікюр вишгородський район",
    "nailflow",
    "nail salon svyatopetrivske",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.svg",
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const nailSalonSchema = {
    "@context": "https://schema.org",
    "@type": "NailSalon",
    "@id": `${baseUrl}/#nailsalon`,
    name: "NailFlow — Преміум манікюр",
    description:
      "Преміум студія манікюру у Святопетрівському, Київська область. Апаратний манікюр, покриття гель-лаком, зміцнення та дизайн нігтів.",
    url: baseUrl,
    telephone: process.env.NEXT_PUBLIC_PHONE ?? "+380XXXXXXXXX",
    image: `${baseUrl}/images/hero-manicure.jpg`,
    priceRange: "₴₴",
    address: {
      "@type": "PostalAddress",
      streetAddress: "вул. Теплична 48",
      addressLocality: "Святопетрівське",
      addressRegion: "Київська область",
      postalCode: "07353",
      addressCountry: "UA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 50.34675,
      longitude: 30.32085,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "20:00",
      },
    ],
    hasMap: `https://maps.google.com/?q=50.34675,30.32085`,
    sameAs: [
      process.env.NEXT_PUBLIC_INSTAGRAM ?? "",
      process.env.NEXT_PUBLIC_TELEGRAM ?? "",
    ].filter(Boolean),
    makesOffer: [
      {
        "@type": "Offer",
        name: "Манікюр + покриття гель-лаком",
        description: "Повний комплекс: підготовка, вирівнювання та однотонне покриття.",
        price: "900",
        priceCurrency: "UAH",
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: "900",
          priceCurrency: "UAH",
        },
      },
      {
        "@type": "Offer",
        name: "Манікюр без покриття",
        description: "Акуратна форма та чистота нігтів з живильним фінішем.",
        price: "600",
        priceCurrency: "UAH",
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: "600",
          priceCurrency: "UAH",
        },
      },
      {
        "@type": "Offer",
        name: "Зміцнення / вирівнювання нігтьової пластини",
        description: "Для тонких, ламких або нерівних нігтів.",
        price: "300",
        priceCurrency: "UAH",
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: "300",
          priceCurrency: "UAH",
        },
      },
    ],
  };

  const webSiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    name: "NailFlow",
    url: baseUrl,
    description: "Онлайн запис на манікюр у Святопетрівському — студія NailFlow",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${baseUrl}/?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html lang="uk">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(nailSalonSchema) }}
        />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}


import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteName = "Преміум манікюр Святопетрівське";
const baseUrl = "https://example.com"; // TODO: замініть на реальний домен

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: `${siteName} – манікюр, покриття, дизайн`,
    template: `%s | ${siteName}`,
  },
  description:
    "Преміум студія манікюру у Святопетрівському. Ідеальний манікюр, покриття гель-лаком та дизайн нігтів. Зручний запис онлайн. Київська область, вул. Теплична 48.",
  openGraph: {
    title: siteName,
    description:
      "Преміум манікюр у Святопетрівському. Затишна студія, стерильність та ідеальне покриття.",
    url: baseUrl,
    siteName,
    locale: "uk_UA",
    type: "website",
  },
  alternates: {
    canonical: baseUrl,
  },
  keywords: [
    "манікюр святопетрівське",
    "манікюр у святопетрівському",
    "манікюр київська область",
    "манікюр біля києва",
    "манікюр покриття гель лак",
    "студія манікюру святопетрівське",
  ],
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NailSalon",
    name: siteName,
    description:
      "Преміум студія манікюру у Святопетрівському, Київська область. Майстер манікюру, покриття гель-лаком, дизайн нігтів.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "вул. Теплична 48",
      addressLocality: "Святопетрівське",
      addressRegion: "Київська область",
      addressCountry: "UA",
    },
    url: baseUrl,
    telephone: "+380XXXXXXXXX", // TODO: замініть на реальний номер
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
    sameAs: [],
  };

  return (
    <html lang="uk">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}


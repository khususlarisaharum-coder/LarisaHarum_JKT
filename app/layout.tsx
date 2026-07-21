import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://larisastore.com"),

  title: {
    default: "Larisa Store | Parfum & Buhur Premium Indonesia",
    template: "%s | Larisa Store",
  },

  description:
    "Larisa Store menyediakan parfum premium dan buhur berkualitas dengan aroma elegan, tahan lama, serta melayani pemesanan melalui WhatsApp.",

  keywords: [
    "Larisa Store",
    "Parfum Premium Indonesia",
    "Parfum Tahan Lama",
    "Parfum Original",
    "Buhur Premium",
    "Buhur Arab",
    "Toko Parfum Online",
    "Custom Aroma Parfum",
    "Parfum Jakarta",
    "Parfum Elegan",
  ],

  authors: [
    {
      name: "Larisa Store",
    },
  ],

  creator: "Larisa Store",

  publisher: "Larisa Store",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://larisastore.com",
    siteName: "Larisa Store",

    title:
      "Larisa Store | Parfum & Buhur Premium Indonesia",

    description:
      "Temukan parfum dan buhur premium dengan aroma elegan, berkualitas, dan tahan lama hanya di Larisa Store.",

    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Larisa Store Parfum & Buhur Premium",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Larisa Store | Parfum & Buhur Premium Indonesia",

    description:
      "Parfum premium dan buhur berkualitas dengan aroma elegan dari Larisa Store.",

    images: [
      "/og-image.jpg",
    ],
  },

  category: "E-commerce",

  alternates: {
    canonical: "https://larisastore.com",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html
      lang="id"
      className={plusJakarta.variable}
      suppressHydrationWarning
    >

      <body className="min-h-screen bg-gray-50 font-sans antialiased text-gray-900">

        {children}

      </body>

    </html>
  );
}
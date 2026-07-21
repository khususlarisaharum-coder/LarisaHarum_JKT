import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plus-jakarta",
});


export const metadata: Metadata = {

  metadataBase: new URL(
    "https://larisaharum-jkt.netlify.app"
  ),


  title: {
    default:
      "Larisa Store | Parfum Premium & Buhur Elegan Indonesia",

    template:
      "%s | Larisa Store",
  },


  description:
    "Larisa Store menyediakan parfum premium, parfum tahan lama, dan buhur berkualitas dengan aroma elegan. Pesan parfum original dan custom aroma melalui WhatsApp.",


  keywords: [

    "Larisa Store",

    "Parfum Premium",

    "Parfum Tahan Lama",

    "Parfum Original",

    "Parfum Jakarta",

    "Toko Parfum Online",

    "Buhur Premium",

    "Buhur Arab",

    "Custom Aroma Parfum",

    "Parfum Elegan",

    "Beli Parfum Online",

    "Parfum Wanita",

    "Parfum Pria",

  ],


  authors: [
    {
      name:
        "Larisa Store",
    },
  ],


  creator:
    "Larisa Store",


  publisher:
    "Larisa Store",



  verification: {

    google:
      "sInVBzeBrNXUOrBNSxsXzTZDSSVoj3RlnzqPzTYIluM",

  },



  icons: {

    icon:
      "/favicon.png",

    shortcut:
      "/favicon.png",

    apple:
      "/favicon.png",

  },



  robots: {

    index:
      true,

    follow:
      true,


    googleBot: {

      index:
        true,

      follow:
        true,

      "max-image-preview":
        "large",

      "max-snippet":
        -1,

    },

  }, 



  openGraph: {

    type:
      "website",


    locale:
      "id_ID",


    url:
      "https://larisaharum-jkt.netlify.app",


    siteName:
      "Larisa Store",


    title:
      "Larisa Store | Parfum Premium & Buhur Elegan",


    description:
      "Temukan koleksi parfum premium dan buhur berkualitas dengan aroma elegan, tahan lama, dan harga terbaik.",


    images: [

      {

        url:
          "/og-image.jpg",

        width:
          1200,

        height:
          630,

        alt:
          "Larisa Store Parfum Premium",

      },

    ],

  }, 



  twitter: {

    card:
      "summary_large_image",


    title:
      "Larisa Store | Parfum Premium & Buhur Elegan",


    description:
      "Parfum premium dan buhur berkualitas dari Larisa Store.",


    images:
      [
        "/og-image.jpg",
      ],

  },



  alternates: {

    canonical:
      "https://larisaharum-jkt.netlify.app",

  },

};



export const viewport: Viewport = {

  width:
    "device-width",

  initialScale:
    1,

};





export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {


  const jsonLd = {

    "@context":
      "https://schema.org",


    "@type":
      "Store",


    name:
      "Larisa Store",


    description:
      "Toko parfum premium dan buhur berkualitas dengan aroma elegan dan tahan lama.",


    url:
      "https://larisaharum-jkt.netlify.app",


    logo:
      "https://larisaharum-jkt.netlify.app/favicon.png",


    image:
      "https://larisaharum-jkt.netlify.app/og-image.jpg",


    priceRange:
      "Rp50.000 - Rp150.000",


    brand: {

      "@type":
        "Brand",

      name:
        "Larisa Store",

    },


    sameAs: [

      "https://www.instagram.com/larisa_harum",

    ],


    address: {

      "@type":
        "PostalAddress",

      addressCountry:
        "Indonesia",

    },


    contactPoint: {

      "@type":
        "ContactPoint",

      contactType:
        "customer service",

      availableLanguage:
        "Indonesian",

    },

  };



  return (

    <html
      lang="id"
      className={plusJakarta.variable}
      suppressHydrationWarning
    >


      <body
        className="
          min-h-screen
          bg-gray-50
          font-sans
          antialiased
          text-gray-900
        "
      >


        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html:
              JSON.stringify(jsonLd),
          }}
        />


        {children}


      </body>


    </html>

  );

}
import type { Metadata } from "next";
import Link from "next/link";

import Navbar from "@/components/Navbar";
import ProductGrid from "@/components/ProductGrid";
import Footer from "@/components/Footer";


export const metadata: Metadata = {

  title:
    "Produk Parfum & Buhur Premium | Larisa Store",


  description:
    "Jelajahi koleksi parfum premium dan buhur Larisa Store dengan berbagai pilihan aroma elegan, tahan lama, dan berkualitas untuk pria maupun wanita.",


  keywords: [

    "Produk Larisa Store",

    "Parfum Premium",

    "Parfum Tahan Lama",

    "Parfum Original",

    "Buhur Premium",

    "Buhur Arab",

    "Toko Parfum Online",

    "Parfum Jakarta",

    "Custom Aroma Parfum",

  ],


  openGraph: {

    title:
      "Produk Parfum & Buhur Premium | Larisa Store",


    description:
      "Temukan berbagai pilihan parfum premium dan buhur berkualitas dari Larisa Store.",


    images: [
      "/og-image.jpg",
    ],

  },


  alternates: {

    canonical:
      "https://larisaharum-jkt.netlify.app/products",

  },

};



export default function ProductsPage() {

  return (

    <>

      <Navbar />


      <main>

        <div className="mx-auto max-w-7xl px-6 pt-10">

          <Link
            href="/"
            className="
              inline-flex
              rounded-xl
              border
              border-gray-300
              px-5
              py-3
              font-medium
              text-gray-700
              transition
              hover:bg-emerald-600
              hover:text-white
            "
          >
            ← Kembali ke Beranda
          </Link>


        </div>


        <ProductGrid />


      </main>


      <Footer />

    </>

  );

}
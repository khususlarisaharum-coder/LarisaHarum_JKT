import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";

import { products } from "@/data/products";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";


interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}


// Membuat route detail untuk semua produk
export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}



// SEO Detail Produk
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {

  const { slug } = await params;


  const product = products.find(
    (item) => item.slug === slug
  );


  if (!product) {
    return {
      title:
        "Produk Tidak Ditemukan | Larisa Store",
    };
  }


  return {

    title:
      `${product.name} | Larisa Store`,


    description:
      `${product.description} Beli ${product.name} dari Larisa Store dengan aroma premium dan kualitas terbaik. Pesan melalui WhatsApp.`,


    keywords: [

      product.name,

      product.category,

      "Larisa Store",

      "Parfum Premium",

      "Buhur Premium",

      "Parfum Tahan Lama",

      "Toko Parfum Online",

      "Custom Aroma Parfum",

    ],



    openGraph: {

      type:
        "website",


      title:
        `${product.name} | Larisa Store`,


      description:
        product.description,


      images: [

        {

          url:
            product.image,

          width:
            600,

          height:
            600,

          alt:
            `${product.name} - Larisa Store`,

        },

      ],

    },



    alternates: {

      canonical:
        `https://larisaharum-jkt.netlify.app/products/${product.slug}`,

    },

  };

}





export default async function ProductDetail({
  params,
}: PageProps) {


  const { slug } = await params;



  const product = products.find(
    (item) => item.slug === slug
  );



  if (!product) {
    notFound();
  }




  const productSchema = {

    "@context":
      "https://schema.org",


    "@type":
      "Product",


    name:
      product.name,


    image:
      `https://larisaharum-jkt.netlify.app${product.image}`,


    description:
      product.description,


    category:
      product.category,


    brand: {

      "@type":
        "Brand",

      name:
        "Larisa Store",

    },


    offers: {

      "@type":
        "Offer",


      price:
        product.price,


      priceCurrency:
        "IDR",


      availability:
        "https://schema.org/InStock",


      url:
        `https://larisaharum-jkt.netlify.app/products/${product.slug}`,

    },

  };





  return (

    <>


      <Navbar />



      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            JSON.stringify(productSchema),
        }}
      />



      <main className="mx-auto max-w-7xl px-6 py-20">


        {/* Back Button */}

        <Link
          href="/products"
          className="mb-10 inline-flex rounded-xl border border-gray-300 px-5 py-3 font-medium text-gray-700 transition hover:bg-emerald-600 hover:text-white"
        >
          ← Kembali ke Produk
        </Link>




        <div className="grid gap-14 lg:grid-cols-2">



          {/* Gambar Produk */}

          <div>

            <Image
              src={product.image}
              alt={`${product.name} - Larisa Store`}
              width={600}
              height={600}
              className="w-full rounded-2xl object-cover shadow-lg"
            />

          </div>





          {/* Informasi Produk */}

          <div>


            <span className="inline-block rounded-full bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-700">
              {product.category}
            </span>



            <h1 className="mt-5 text-5xl font-bold text-gray-900">
              {product.name}
            </h1>



            <p className="mt-6 text-3xl font-bold text-emerald-600">
              Rp {product.price.toLocaleString("id-ID")}
            </p>



            <p className="mt-8 leading-8 text-gray-600">
              {product.description}
            </p>




            {/* Notes Parfum */}

            {product.topNotes && (

              <div className="mt-10 space-y-6">


                <div>

                  <h3 className="mb-2 text-lg font-bold">
                    Top Notes
                  </h3>


                  <div className="flex flex-wrap gap-2">

                    {product.topNotes.map((note) => (

                      <span
                        key={note}
                        className="rounded-full bg-gray-100 px-4 py-2 text-sm"
                      >
                        {note}
                      </span>

                    ))}

                  </div>

                </div>




                <div>

                  <h3 className="mb-2 text-lg font-bold">
                    Middle Notes
                  </h3>


                  <div className="flex flex-wrap gap-2">

                    {product.middleNotes?.map((note) => (

                      <span
                        key={note}
                        className="rounded-full bg-gray-100 px-4 py-2 text-sm"
                      >
                        {note}
                      </span>

                    ))}

                  </div>

                </div>




                <div>

                  <h3 className="mb-2 text-lg font-bold">
                    Base Notes
                  </h3>


                  <div className="flex flex-wrap gap-2">

                    {product.baseNotes?.map((note) => (

                      <span
                        key={note}
                        className="rounded-full bg-gray-100 px-4 py-2 text-sm"
                      >
                        {note}
                      </span>

                    ))}

                  </div>

                </div>


              </div>

            )}






            {/* Tombol Pesan */}

            <div className="mt-12 flex flex-col gap-4 sm:flex-row">


              <a
                href={`https://wa.me/62895700900126?text=${encodeURIComponent(
                  `Halo Larisa Store, saya tertarik dengan produk ${product.name}. Apakah masih tersedia?`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-8 py-4 font-semibold text-white transition hover:bg-emerald-700"
              >
                Pesan Produk
              </a>





              <a
                href={`https://wa.me/62895700900126?text=${encodeURIComponent(
                  `Halo Larisa Store, saya ingin konsultasi custom aroma dari produk ${product.name}. Saya ingin melakukan mix atau request aroma sesuai kebutuhan saya.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl border border-emerald-600 px-8 py-4 font-semibold text-emerald-700 transition hover:bg-emerald-600 hover:text-white"
              >
                Custom Aroma
              </a>


            </div>



          </div>



        </div>



      </main>




      <Footer />


    </>

  );
}
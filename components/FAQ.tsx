"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";


const faqs = [
  {
    question:
      "Bagaimana cara melakukan pemesanan?",

    answer:
      "Pilih produk yang Anda inginkan, kemudian klik tombol Pesan Produk. Anda akan diarahkan ke WhatsApp Larisa Store untuk melakukan konfirmasi pesanan dan proses pembelian.",
  },

  {
    question:
      "Apakah bisa melakukan custom atau mix aroma?",

    answer:
      "Bisa. Larisa Store menyediakan layanan konsultasi aroma. Anda dapat melakukan request aroma, memilih karakter wangi, atau mengkombinasikan aroma sesuai kebutuhan melalui WhatsApp.",
  },

  {
    question:
      "Apakah produk yang dijual berkualitas?",

    answer:
      "Kami menyediakan parfum dan buhur premium yang telah dipilih secara selektif dengan aroma elegan, tahan lama, dan nyaman digunakan.",
  },

  {
    question:
      "Bagaimana metode pembayaran?",

    answer:
      "Metode pembayaran akan dikonfirmasi melalui WhatsApp setelah pesanan dibuat. Tim Larisa Store akan membantu proses pembayaran hingga pesanan siap dikirim.",
  },

  {
    question:
      "Apakah tersedia pengiriman ke seluruh Indonesia?",

    answer:
      "Ya. Larisa Store melayani pengiriman ke seluruh Indonesia melalui jasa ekspedisi terpercaya.",
  },

  {
    question:
      "Berapa lama proses pengiriman?",

    answer:
      "Pesanan akan diproses maksimal 1×24 jam setelah pembayaran dikonfirmasi. Lama pengiriman menyesuaikan lokasi tujuan dan jasa ekspedisi.",
  },
];



export default function FAQ() {

  const [activeIndex, setActiveIndex] =
    useState<number | null>(0);



  const toggleFAQ = (index:number) => {

    setActiveIndex(
      activeIndex === index
        ? null
        : index
    );

  };



  const faqSchema = {

    "@context":
      "https://schema.org",

    "@type":
      "FAQPage",


    mainEntity:
      faqs.map((faq) => ({

        "@type":
          "Question",

        name:
          faq.question,


        acceptedAnswer: {

          "@type":
            "Answer",

          text:
            faq.answer,

        },

      })),

  };



  return (

    <section
      id="faq"
      className="bg-gray-50 py-20 md:py-24"
    >


      <script
        type="application/ld+json"

        dangerouslySetInnerHTML={{
          __html:
            JSON.stringify(faqSchema),
        }}
      />



      <div className="mx-auto max-w-5xl px-6">


        <div className="mx-auto max-w-3xl text-center">


          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-700">
            FAQ
          </span>


          <h2 className="mt-4 text-3xl font-bold leading-tight text-gray-900 md:text-4xl lg:text-5xl">
            Pertanyaan yang Sering Diajukan
          </h2>


          <p className="mt-6 text-base leading-8 text-gray-600 md:text-lg">
            Temukan informasi mengenai pemesanan, produk, custom aroma,
            dan proses pengiriman Larisa Store.
          </p>


        </div>



        <div className="mt-16 space-y-5">


          {faqs.map((faq,index)=>(


            <article

              key={faq.question}

              className="
              overflow-hidden
              rounded-2xl
              border
              border-gray-200
              bg-white
              shadow-sm
              transition-all
              duration-300
              hover:border-emerald-200
              hover:shadow-md
              "

            >


              <button

                type="button"

                onClick={() =>
                  toggleFAQ(index)
                }

                className="
                flex
                w-full
                items-center
                justify-between
                px-6
                py-5
                text-left
                transition
                hover:bg-emerald-50
                "

              >


                <span className="pr-4 text-base font-semibold text-gray-900 md:text-lg">

                  {faq.question}

                </span>



                <ChevronDown

                  className={`
                  h-6
                  w-6
                  flex-shrink-0
                  text-emerald-700
                  transition-transform
                  duration-300

                  ${
                    activeIndex === index
                    ? "rotate-180"
                    : ""
                  }
                  `}

                />


              </button>




              {activeIndex === index && (

                <div className="border-t border-gray-100 px-6 py-5">

                  <p className="leading-8 text-gray-600">

                    {faq.answer}

                  </p>

                </div>

              )}


            </article>


          ))}


        </div>


      </div>


    </section>

  );

}
import {
  Phone,
  MapPin,
  Clock,
} from "lucide-react";

import { FaInstagram } from "react-icons/fa";


const contacts = [

  {
    title: "WhatsApp",
    value: "+62 895-7009-00126",
    icon: Phone,
  },


  {
    title: "Instagram",
    value: "@larisastore",
    icon: FaInstagram,
  },


  {
    title: "Alamat",
    value: "Jakarta, Indonesia",
    icon: MapPin,
  },


  {
    title: "Jam Operasional",
    value: (
      <>
        Senin - Minggu
        <br />
        08.00 - 21.00 WIB
      </>
    ),
    icon: Clock,
  },

];



export default function ContactSection() {


  const businessSchema = {

    "@context":
      "https://schema.org",


    "@type":
      "LocalBusiness",


    name:
      "Larisa Store",


    description:
      "Larisa Store menyediakan parfum premium dan buhur berkualitas dengan aroma elegan, tahan lama, dan melayani pemesanan online.",


    image:
      "https://larisaharum-jkt.netlify.app/favicon.png",


    telephone:
      "+62895700900126",


    address: {

      "@type":
        "PostalAddress",

      addressLocality:
        "Jakarta",

      addressCountry:
        "ID",

    },


    openingHoursSpecification: {

      "@type":
        "OpeningHoursSpecification",

      dayOfWeek: [

        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",

      ],

      opens:
        "08:00",

      closes:
        "21:00",

    },


    sameAs: [

      "https://www.instagram.com/larisa_harum",

    ],

  };



  return (

    <section
      id="kontak"
      className="bg-gradient-to-r from-gray-900 to-emerald-900 py-20 text-white md:py-24"
    >


      <script
        type="application/ld+json"

        dangerouslySetInnerHTML={{
          __html:
            JSON.stringify(businessSchema),
        }}
      />



      <div className="mx-auto max-w-7xl px-6">


        <div className="mx-auto max-w-3xl text-center">


          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-300">
            Hubungi Kami
          </span>


          <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">
            Siap Menemukan Aroma Favorit Anda?
          </h2>


          <p className="mt-6 text-base leading-8 text-gray-300 md:text-lg">
            Hubungi Larisa Store melalui WhatsApp untuk konsultasi produk,
            informasi stok, maupun melakukan pemesanan parfum dan buhur premium.
          </p>


        </div>




        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">


          {contacts.map((item)=>{

            const Icon = item.icon;


            return (

              <article

                key={item.title}

                className="
                group
                rounded-2xl
                border
                border-white/10
                bg-white/10
                p-6
                backdrop-blur-sm
                transition-all
                duration-300
                hover:-translate-y-1
                hover:bg-white/15
                hover:shadow-xl
                "

              >


                <div className="
                mb-5
                inline-flex
                rounded-xl
                bg-emerald-600/20
                p-3
                transition-all
                duration-300
                group-hover:bg-emerald-600
                ">

                  <Icon className="
                  h-7
                  w-7
                  text-emerald-300
                  transition-colors
                  duration-300
                  group-hover:text-white
                  "/>

                </div>




                <h3 className="text-lg font-semibold">

                  {item.title}

                </h3>




                <p className="mt-2 leading-7 text-gray-300">

                  {item.value}

                </p>


              </article>

            );

          })}


        </div>





        <div className="mt-16 text-center">


          <a

            href="https://wa.me/62895700900126"

            target="_blank"

            rel="noopener noreferrer"

            aria-label="Hubungi Larisa Store melalui WhatsApp"

            className="
            inline-flex
            items-center
            justify-center
            rounded-xl
            bg-emerald-600
            px-8
            py-4
            font-semibold
            transition-all
            duration-300
            hover:-translate-y-1
            hover:bg-emerald-700
            hover:shadow-lg
            "

          >

            Hubungi via WhatsApp

          </a>


        </div>



      </div>


    </section>

  );

}
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-gradient-to-b from-gray-50 via-white to-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-12 md:gap-16 md:py-24 lg:grid lg:grid-cols-2 lg:items-center">

        {/* Left Content */}
        <div className="min-w-0">
          <span className="inline-flex rounded-full bg-emerald-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700 sm:text-sm">
            Larisa Harum Store
          </span>

          <h1 className="mt-6 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl md:text-5xl lg:text-6xl">
            Temukan
            <span className="block text-emerald-700">
              Aroma Favorit Anda
            </span>
          </h1>

          <p className="mt-6 max-w-xl break-words text-base leading-7 text-gray-600 md:text-lg md:leading-8">
            Jelajahi koleksi parfum dan buhur premium dengan aroma elegan,
            tahan lama, serta cocok digunakan untuk berbagai aktivitas dan
            momen spesial Anda.
          </p>

          {/* CTA */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/products"
              className="rounded-xl bg-emerald-600 px-8 py-3 text-center font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-700 hover:shadow-lg"
            >
              Lihat Produk
            </Link>

            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hubungi Larisa Store melalui WhatsApp"
              className="rounded-xl border border-gray-300 px-8 py-3 text-center font-semibold text-gray-900 transition-all duration-300 hover:-translate-y-1 hover:border-gray-900 hover:bg-gray-900 hover:text-white hover:shadow-lg"
            >
              Hubungi Kami
            </a>
          </div>

          {/* Stats */}
          <div className="mt-10 grid grid-cols-3 gap-3 border-t border-gray-200 pt-6 sm:gap-6">
            <div>
              <h3 className="text-xl font-bold text-emerald-700 sm:text-2xl">
                15+
              </h3>
              <p className="mt-1 text-xs text-gray-600 sm:text-sm">
                Produk Premium
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-emerald-700 sm:text-2xl">
                10
              </h3>
              <p className="mt-1 text-xs text-gray-600 sm:text-sm">
                Koleksi Parfum
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-emerald-700 sm:text-2xl">
                5
              </h3>
              <p className="mt-1 text-xs text-gray-600 sm:text-sm">
                Koleksi Buhur
              </p>
            </div>
          </div>
        </div>


        {/* Image */}
        <div className="relative order-last flex justify-center lg:order-last">
          <div className="absolute left-1/2 top-1/2 -z-10 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-100 blur-3xl sm:h-80 sm:w-80" />

          <Image
            src="/hero.jpg"
            alt="Parfum dan Buhur Premium Larisa Store"
            width={600}
            height={700}
            priority
            sizes="(max-width:768px) 90vw, 600px"
            className="w-full max-w-xs rounded-3xl object-cover shadow-2xl transition-transform duration-500 hover:scale-[1.02] sm:max-w-md"
          />
        </div>

      </div>
    </section>
  );
}
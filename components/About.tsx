import Link from "next/link";
import {
  Sparkles,
  ShieldCheck,
  Truck,
  HeartHandshake,
} from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Produk Berkualitas",
    description:
      "Kami menyediakan parfum dan buhur pilihan dengan kualitas terbaik dan aroma yang elegan.",
  },
  {
    icon: ShieldCheck,
    title: "Aroma Tahan Lama",
    description:
      "Menggunakan bahan berkualitas sehingga menghasilkan aroma yang awet dan nyaman digunakan.",
  },
  {
    icon: Truck,
    title: "Pengiriman Cepat",
    description:
      "Pesanan diproses dengan aman dan dikirim secepat mungkin ke seluruh Indonesia.",
  },
  {
    icon: HeartHandshake,
    title: "Pelayanan Ramah",
    description:
      "Kami siap membantu Anda dalam memilih produk terbaik sebelum maupun sesudah pembelian.",
  },
];

export default function About() {
  return (
    <section
      id="tentang"
      className="bg-white py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-700">
            Tentang Kami
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-gray-900 md:text-4xl lg:text-5xl">
            Menghadirkan Aroma Premium untuk Setiap Momen
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-600 md:text-lg">
            Larisa Store menyediakan berbagai pilihan parfum dan buhur premium
            dengan kualitas terbaik, aroma tahan lama, serta harga yang
            terjangkau. Kami berkomitmen memberikan pengalaman berbelanja yang
            mudah, nyaman, dan terpercaya bagi setiap pelanggan.
          </p>
        </div>

        {/* Features */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl"
              >
                <div className="mb-5 inline-flex rounded-xl bg-emerald-50 p-3 transition-all duration-300 group-hover:bg-emerald-700">
                  <Icon className="h-8 w-8 text-emerald-700 transition-colors duration-300 group-hover:text-white" />
                </div>

                <h3 className="text-xl font-semibold text-gray-900">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-20 rounded-3xl bg-gradient-to-r from-gray-900 to-emerald-900 px-8 py-14 text-center text-white md:px-16">
          <h3 className="text-3xl font-bold md:text-4xl">
            Temukan Aroma Favorit Anda
          </h3>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-200">
            Jelajahi koleksi parfum dan buhur premium dari Larisa Store atau
            hubungi kami melalui WhatsApp untuk mendapatkan rekomendasi produk
            yang sesuai dengan kebutuhan Anda.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/products"
              className="rounded-xl bg-emerald-600 px-8 py-3 font-semibold transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-700"
            >
              Lihat Produk
            </Link>

            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hubungi Larisa Store melalui WhatsApp"
              className="rounded-xl border border-white px-8 py-3 font-semibold transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-gray-900"
            >
              Hubungi Kami
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
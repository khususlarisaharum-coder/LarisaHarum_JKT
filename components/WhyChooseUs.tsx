import {
  Award,
  Truck,
  ShieldCheck,
  Headset,
} from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Aroma Premium",
    description:
      "Menghadirkan parfum dan buhur dengan aroma elegan, mewah, serta tahan lama untuk menemani setiap aktivitas Anda.",
  },
  {
    icon: ShieldCheck,
    title: "Produk Berkualitas",
    description:
      "Seluruh produk dipilih secara selektif untuk memastikan kualitas terbaik dan kepuasan pelanggan.",
  },
  {
    icon: Truck,
    title: "Pengiriman Cepat",
    description:
      "Pesanan diproses dengan cepat dan dikirim ke seluruh Indonesia melalui jasa ekspedisi terpercaya.",
  },
  {
    icon: Headset,
    title: "Pelayanan Ramah",
    description:
      "Tim Larisa Store siap membantu Anda memilih parfum atau buhur yang sesuai dengan kebutuhan.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="keunggulan"
      className="bg-white py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-700">
            Keunggulan Kami
          </span>

          <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl lg:text-5xl">
            Kenapa Memilih Larisa Store?
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-600 md:text-lg">
            Kami berkomitmen menghadirkan produk berkualitas premium dengan
            pelayanan terbaik agar setiap pelanggan mendapatkan pengalaman
            berbelanja yang nyaman dan memuaskan.
          </p>
        </div>

        {/* Features */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="group rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-emerald-200 hover:shadow-xl"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 transition-colors duration-300 group-hover:bg-emerald-600">
                  <Icon className="h-7 w-7 text-emerald-700 transition-colors duration-300 group-hover:text-white" />
                </div>

                <h3 className="text-xl font-semibold text-gray-900">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-8 text-gray-600">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
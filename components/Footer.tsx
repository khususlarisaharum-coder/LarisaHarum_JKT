import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link
              href="/"
              className="inline-block text-2xl font-bold text-white transition hover:text-emerald-400"
            >
              Larisa Harum 
            </Link>

            <p className="mt-5 leading-8 text-gray-400">
              Menyediakan parfum dan buhur premium dengan aroma elegan,
              berkualitas, dan tahan lama untuk menemani setiap aktivitas Anda.
            </p>
          </div>


          {/* Menu */}
          <div>
            <h3 className="text-lg font-semibold text-white">
              Menu
            </h3>

            <ul className="mt-5 space-y-3">

              <li>
                <Link
                  href="/"
                  className="transition duration-300 hover:text-emerald-400"
                >
                  Beranda
                </Link>
              </li>


              <li>
                <Link
                  href="/products"
                  className="transition duration-300 hover:text-emerald-400"
                >
                  Produk
                </Link>
              </li>


              <li>
                <Link
                  href="/#tentang"
                  className="transition duration-300 hover:text-emerald-400"
                >
                  Tentang Kami
                </Link>
              </li>


              <li>
                <Link
                  href="/#faq"
                  className="transition duration-300 hover:text-emerald-400"
                >
                  FAQ
                </Link>
              </li>


              <li>
                <Link
                  href="/#kontak"
                  className="transition duration-300 hover:text-emerald-400"
                >
                  Kontak
                </Link>
              </li>

            </ul>
          </div>


          {/* Kontak */}
          <div>
            <h3 className="text-lg font-semibold text-white">
              Kontak
            </h3>

            <ul className="mt-5 space-y-3 leading-7">

              <li>
                WhatsApp : +62 895-7009-00126
              </li>


              <li>
                Instagram :{" "}
                <a
                  href="https://www.instagram.com/larisa_harum"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-emerald-400"
                >
                  @larisa_harum
                </a>
              </li>


              <li>
                Jakarta, Indonesia
              </li>

            </ul>
          </div>


          {/* Jam Operasional */}
          <div>
            <h3 className="text-lg font-semibold text-white">
              Jam Operasional
            </h3>

            <ul className="mt-5 space-y-3 leading-7">

              <li>
                Senin - Minggu
              </li>

              <li>
                08.00 - 21.00 WIB
              </li>

            </ul>
          </div>


        </div>


        {/* Bottom */}
        <div className="mt-14 border-t border-gray-800 pt-8 text-center text-sm text-gray-500">

          <p>
            © {new Date().getFullYear()} Larisa Harum. All Rights Reserved.
          </p>


          <p className="mt-2">
            Dirancang & Dikembangkan oleh{" "}
            <span className="font-semibold text-emerald-400">
              Arsyaf Dwi Nur Prasetyo
            </span>
          </p>

        </div>

      </div>
    </footer>
  );
}
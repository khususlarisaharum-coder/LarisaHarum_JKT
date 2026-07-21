import Link from "next/link";
import Navbar from "@/components/Navbar";
import ProductGrid from "@/components/ProductGrid";
import Footer from "@/components/Footer";

export default function ProductsPage() {
  return (
    <>
      <Navbar />

      <main>
        <div className="mx-auto max-w-7xl px-6 pt-10">
          <Link
            href="/"
            className="inline-flex rounded-xl border border-gray-300 px-5 py-3 font-medium text-gray-700 transition hover:bg-emerald-600 hover:text-white"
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
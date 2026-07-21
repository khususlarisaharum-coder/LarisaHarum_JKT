import { products } from "@/data/products";
import ProductCard from "./ProductCard";

export default function BestSeller() {
  const bestSellerProducts = products.filter(
    (product) => product.bestSeller
  );

  return (
    <section
      id="best-seller"
      className="bg-white py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-700">
            Favorit Pelanggan
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-gray-900 md:text-4xl lg:text-5xl">
            Produk Terlaris
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-600 md:text-lg">
            Koleksi parfum dan buhur pilihan yang paling banyak diminati karena
            kualitas premium, aroma tahan lama, serta menjadi favorit pelanggan
            Larisa Store.
          </p>
        </div>

        {/* Product List */}
        {bestSellerProducts.length > 0 ? (
          <div className="mt-16 grid grid-cols-2 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {bestSellerProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        ) : (
          <div className="mt-16 rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-10 text-center">
            <p className="text-gray-500">
              Produk best seller sedang diperbarui.
            </p>
          </div>
        )}

      </div>
    </section>
  );
}
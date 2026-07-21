"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { products } from "@/data/products";
import ProductCard from "./ProductCard";

export default function ProductGrid() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchCategory =
        category === "Semua" || product.category === category;

      const matchSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.description.toLowerCase().includes(search.toLowerCase());

      return matchCategory && matchSearch;
    });
  }, [search, category]);

  return (
    <section
      id="produk"
      className="bg-gray-50 py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">

          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-700">
            Koleksi Kami
          </span>


          <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl lg:text-5xl">
            Semua Produk
          </h2>


          <p className="mt-6 text-base leading-8 text-gray-600 md:text-lg">
            Jelajahi koleksi parfum dan buhur premium dengan aroma elegan,
            berkualitas, dan tahan lama dari Larisa Store.
          </p>

        </div>


        {/* Search */}
        <div className="mx-auto mt-12 max-w-xl">

          <div className="relative">

            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />


            <input
              type="text"
              aria-label="Cari produk"
              placeholder="Cari parfum atau buhur..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-12 pr-4 outline-none transition-all duration-300 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100"
            />

          </div>

        </div>


        {/* Filter */}
        <div className="mt-8 flex flex-wrap justify-center gap-3">

          {["Semua", "Parfum", "Buhur"].map((item) => (

            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                category === item
                  ? "bg-emerald-600 text-white shadow-md"
                  : "border border-gray-300 bg-white text-gray-700 hover:-translate-y-0.5 hover:border-emerald-600 hover:text-emerald-700 hover:shadow-md"
              }`}
            >
              {item}
            </button>

          ))}

        </div>


        {/* Result Count */}
        <p className="mt-8 text-center text-sm text-gray-500">

          Menampilkan{" "}

          <span className="font-semibold text-emerald-700">
            {filteredProducts.length}
          </span>{" "}

          produk

        </p>


        {/* Product Grid */}
        {filteredProducts.length > 0 ? (

          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">

            {filteredProducts.map((product) => (

              <ProductCard
                key={product.id}
                product={product}
              />

            ))}

          </div>

        ) : (

          <div className="mt-16 rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center shadow-sm">

            <h3 className="text-xl font-semibold text-gray-900">
              Produk tidak ditemukan
            </h3>


            <p className="mt-3 text-gray-500">
              Coba gunakan kata kunci lain atau ubah filter kategori.
            </p>

          </div>

        )}

      </div>
    </section>
  );
}
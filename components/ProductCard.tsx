import Image from "next/image";
import Link from "next/link";

type Product = {
  id: number;
  slug: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  bestSeller: boolean;
};

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({
  product,
}: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      {/* Product Image */}
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
        <Image
          src={product.image}
          alt={`${product.name} - ${product.category} Larisa Store`}
          fill
          sizes="(max-width:768px) 50vw, (max-width:1200px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {product.bestSeller && (
          <span className="absolute left-4 top-4 rounded-full bg-emerald-700 px-3 py-1 text-xs font-semibold text-white ring-2 ring-white shadow">
            Best Seller
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <p className="text-sm font-medium uppercase tracking-wide text-emerald-700">
          {product.category}
        </p>

        <h3 className="mt-2 line-clamp-2 text-xl font-bold text-gray-900">
          {product.name}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-500">
          {product.description}
        </p>

        <p className="mt-4 text-2xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-emerald-700">
          Rp {product.price.toLocaleString("id-ID")}
        </p>

        <Link
          href={`/products/${product.slug}`}
          aria-label={`Lihat detail ${product.name}`}
          className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-lg"
        >
          Lihat Detail
        </Link>
      </div>
    </article>
  );
}
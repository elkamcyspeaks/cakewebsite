import Link from "next/link";
import { Product, productImage } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  const image = productImage(product);
  const selectable = product.available;

  return (
    <article className="group flex flex-col h-full bg-white rounded-3xl overflow-hidden border border-[#f6e4e4] shadow-[0_2px_18px_rgba(236,75,103,0.05)] hover:shadow-[0_12px_32px_rgba(236,75,103,0.12)] hover:-translate-y-1 transition-all duration-300">
      <Link
        href={`/shop/${product.id}`}
        className="relative block aspect-[4/3] overflow-hidden bg-[#fdf0f1]"
        aria-label={`View ${product.name}`}
      >
        <img
          src={image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {!product.available && (
          <div className="absolute inset-0 bg-black/45 flex items-center justify-center">
            <span
              className="text-white font-semibold text-sm px-4 py-1.5 rounded-full"
              style={{ backgroundColor: "#ec4b67" }}
            >
              Sold Out
            </span>
          </div>
        )}
      </Link>

      <div className="flex flex-col flex-1 p-5">
        <span
          className="text-[11px] font-semibold tracking-[0.15em] uppercase"
          style={{ color: "#ec4b67" }}
        >
          {product.category}
        </span>
        <h3
          className="mt-2 text-lg font-semibold leading-snug line-clamp-2 min-h-[3.25rem]"
          style={{
            color: "#1f1f1f",
            fontFamily: "var(--font-inter), system-ui, sans-serif",
            textTransform: "none",
          }}
          title={product.name}
        >
          {product.name}
        </h3>
        <p
          className="mt-1.5 text-sm leading-relaxed line-clamp-2 min-h-[2.5rem]"
          style={{ color: "#6b6b6b" }}
        >
          {product.description}
        </p>

        <div className="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-[#f8ecec]">
          <span
            className="text-xl font-bold"
            style={{ color: "#1f1f1f" }}
          >
            £{product.price.toFixed(2)}
          </span>
          {selectable ? (
            <Link
              href={`/shop/${product.id}`}
              className="px-5 py-2.5 rounded-full text-white text-sm font-semibold transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#ec4b67" }}
            >
              Select
            </Link>
          ) : (
            <span className="px-5 py-2.5 rounded-full text-sm font-semibold bg-[#f5eeee] text-[#9a8f8f]">
              Sold out
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

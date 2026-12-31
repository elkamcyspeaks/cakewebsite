import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CakeCustomizer from "@/components/CakeCustomizer";
import CakeReviews from "@/components/CakeReviews";
import { products, productImage } from "@/lib/products";
import { getProductDetails } from "@/lib/product-details";

type PageProps = { params: Promise<{ id: string }> };

// The page reads route params directly. Let it wait for them instead of
// streaming an empty shell, so Next.js does not warn during navigation.
export const instant = false;

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  return {
    title: product
      ? `${product.name} | Bloom & Crumb`
      : "Cake | Bloom & Crumb",
  };
}

const cardClass =
  "bg-white rounded-3xl border border-[#f6e4e4] shadow-[0_2px_18px_rgba(236,75,103,0.05)] p-6 md:p-8";

const eyebrowClass = "text-xs font-semibold tracking-[0.2em] uppercase";

export default async function CakePage({ params }: PageProps) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) notFound();

  const details = getProductDetails(product.id);

  return (
    <>
      <CakeCustomizer
        product={{ ...product, image: productImage(product) }}
      />

      {/* About, ingredients and key facts */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 md:pb-12 space-y-6">
        <div className={cardClass}>
          <span className={eyebrowClass} style={{ color: "#ec4b67" }}>
            About this cake
          </span>
          <h2 className="font-serif text-2xl md:text-3xl font-black text-brown leading-tight mt-2">
            {product.name}
          </h2>
          <p className="mt-4 leading-relaxed max-w-3xl" style={{ color: "#6b6b6b" }}>
            {details.details}
          </p>

          <div className="mt-8 pt-6 border-t border-[#f6e4e4]">
            <h3 className={eyebrowClass} style={{ color: "#ec4b67" }}>
              Ingredients
            </h3>
            <ul className="mt-4 grid sm:grid-cols-2 gap-x-8 gap-y-2.5">
              {details.ingredients.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed"
                  style={{ color: "#6b6b6b" }}
                >
                  <span
                    aria-hidden
                    className="mt-1.5 h-1.5 w-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: "#ec4b67" }}
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          <div className={cardClass}>
            <h3 className={eyebrowClass} style={{ color: "#ec4b67" }}>
              Allergens
            </h3>
            {product.allergens.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {product.allergens.map((a) => (
                  <span
                    key={a}
                    className="text-xs font-medium px-3 py-1.5 rounded-full border"
                    style={{
                      borderColor: "#f0d6d9",
                      backgroundColor: "#fdf8f5",
                      color: "#1f1f1f",
                    }}
                  >
                    {a}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm" style={{ color: "#6b6b6b" }}>
                This item has no food allergens.
              </p>
            )}
            <p className="mt-4 text-xs leading-relaxed" style={{ color: "#6b6b6b" }}>
              This list covers what goes into the cake. Our kitchen also bakes
              with nuts, gluten, dairy and eggs, so small traces are possible.
              Tell us about any allergies when you order.
            </p>
          </div>

          <div className={cardClass}>
            <h3 className={eyebrowClass} style={{ color: "#ec4b67" }}>
              Serves
            </h3>
            <p className="mt-3 text-2xl font-black" style={{ color: "#1f1f1f" }}>
              {details.serves}
            </p>
            <p className="mt-3 text-xs leading-relaxed" style={{ color: "#6b6b6b" }}>
              A guide only. Cut slices smaller for a bigger crowd.
            </p>
          </div>

          <div className={cardClass}>
            <h3 className={eyebrowClass} style={{ color: "#ec4b67" }}>
              Made fresh
            </h3>
            <p className="mt-3 text-2xl font-black" style={{ color: "#1f1f1f" }}>
              48 hours
            </p>
            <p className="mt-3 text-xs leading-relaxed" style={{ color: "#6b6b6b" }}>
              Every cake is baked after you order. Please order at least two
              days before you need it.
            </p>
          </div>
        </div>
      </section>

      {/* Customer reviews written by visitors */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 md:pb-24">
        <div className="mb-6">
          <span className={eyebrowClass} style={{ color: "#ec4b67" }}>
            Reviews
          </span>
          <h2 className="font-serif text-2xl md:text-3xl font-black text-brown leading-tight mt-2">
            Share your thoughts on this cake
          </h2>
        </div>
        <CakeReviews productId={product.id} productName={product.name} />
      </section>
    </>
  );
}

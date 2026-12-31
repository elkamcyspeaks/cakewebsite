"use client";

import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { useCart } from "@/lib/cart-context";
import {
  ACCENT,
  ICON_BG,
  INK,
  MUTED,
  card,
  eyebrow,
  primaryButton,
} from "@/lib/ui";

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice, totalItems, hydrated } = useCart();

  if (!hydrated) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-20 text-center text-sm" style={{ color: MUTED }}>
        Loading your cart…
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <>
        <PageHeader
          eyebrow="Your Order"
          title="Your Cart"
          subtitle="Your cakes will wait for you here."
        />
        <div className="max-w-2xl mx-auto px-4 py-14 md:py-20">
          <div className={`${card} p-8 md:p-12 text-center`}>
            <span
              className="h-16 w-16 mx-auto rounded-full flex items-center justify-center text-3xl mb-5"
              style={{ backgroundColor: ICON_BG }}
              aria-hidden
            >
              🛒
            </span>
            <h2 className="font-serif text-2xl md:text-3xl font-black mb-2" style={{ color: INK }}>
              Your Cart is Empty
            </h2>
            <p className="mb-8" style={{ color: MUTED }}>
              Looks like you haven&apos;t added any cakes yet.
            </p>
            <Link href="/shop" className={`${primaryButton} px-7 py-3.5`}>
              Start Shopping <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader
        eyebrow="Your Order"
        title="Your Cart"
        subtitle={`You have ${totalItems} ${totalItems === 1 ? "item" : "items"} ready to go.`}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className={`${card} p-4 md:p-5 flex flex-col sm:flex-row sm:items-center gap-4`}
              >
                <div
                  className="h-44 sm:h-24 sm:w-24 rounded-2xl overflow-hidden shrink-0"
                  style={{ backgroundColor: ICON_BG }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="font-serif text-lg font-black leading-snug" style={{ color: INK }}>
                    {item.name}
                  </h2>
                  {item.details && (
                    <p className="text-xs mt-1.5 leading-relaxed" style={{ color: MUTED }}>
                      {item.details}
                    </p>
                  )}
                  <p className="text-sm font-semibold mt-2" style={{ color: ACCENT }}>
                    £{item.price.toFixed(2)}
                  </p>
                </div>
                <div className="flex items-center gap-2 self-start sm:self-center">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    aria-label={`Remove one ${item.name}`}
                    className="h-9 w-9 rounded-full border border-[#f0d6d9] bg-white font-bold transition-colors hover:border-[#ec4b67] hover:text-[#ec4b67]"
                    style={{ color: INK }}
                  >
                    −
                  </button>
                  <span className="w-7 text-center text-sm font-semibold" style={{ color: INK }}>
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    aria-label={`Add one ${item.name}`}
                    className="h-9 w-9 rounded-full border border-[#f0d6d9] bg-white font-bold transition-colors hover:border-[#ec4b67] hover:text-[#ec4b67]"
                    style={{ color: INK }}
                  >
                    +
                  </button>
                </div>
                <div className="text-left sm:text-right sm:min-w-[88px]">
                  <p className="font-semibold" style={{ color: INK }}>
                    £{(item.price * item.quantity).toFixed(2)}
                  </p>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="text-xs mt-1 transition-opacity hover:opacity-70"
                    style={{ color: ACCENT }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order summary */}
          <div className={`${card} p-6 md:p-8 h-fit lg:sticky lg:top-28`}>
            <span className={eyebrow} style={{ color: ACCENT }}>
              Summary
            </span>
            <h2 className="font-serif text-2xl font-black mt-2 mb-5" style={{ color: INK }}>
              Order Summary
            </h2>
            <div className="space-y-3 text-sm pb-4 border-b border-[#f6e4e4]">
              <div className="flex justify-between gap-4">
                <span style={{ color: MUTED }}>Subtotal</span>
                <span className="font-medium" style={{ color: INK }}>
                  £{totalPrice.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span style={{ color: MUTED }}>Delivery</span>
                <span style={{ color: MUTED }}>Calculated at checkout</span>
              </div>
            </div>
            <div className="flex justify-between items-baseline pt-4 mb-6">
              <span className="font-semibold" style={{ color: INK }}>
                Total
              </span>
              <span className="font-serif text-2xl font-black" style={{ color: ACCENT }}>
                £{totalPrice.toFixed(2)}
              </span>
            </div>
            <Link href="/checkout" className={`${primaryButton} w-full py-3.5`}>
              Proceed to Checkout
            </Link>
            <Link
              href="/shop"
              className="block w-full text-center py-3 mt-3 text-sm font-semibold transition-opacity hover:opacity-70"
              style={{ color: ACCENT }}
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

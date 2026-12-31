"use client";

import { useState } from "react";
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
  field,
  label as labelClass,
  primaryButton,
} from "@/lib/ui";

export default function CheckoutPage() {
  const { items, totalPrice, clearCart, hydrated } = useCart();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postcode: "",
    deliveryDate: "",
    notes: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    clearCart();
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <span
          className="h-16 w-16 mx-auto rounded-full flex items-center justify-center text-3xl mb-5"
          style={{ backgroundColor: ICON_BG }}
          aria-hidden
        >
          🎉
        </span>
        <span className={eyebrow} style={{ color: ACCENT }}>
          Thank you
        </span>
        <h1 className="font-serif text-4xl font-black mb-4 mt-3" style={{ color: INK }}>
          Order Placed Successfully!
        </h1>
        <p className="leading-relaxed mb-8" style={{ color: MUTED }}>
          Thank you for your order. We will send a confirmation email shortly
          with your order details and delivery information.
        </p>
        <Link href="/" className={`${primaryButton} px-7 py-3.5`}>
          Back to Home
        </Link>
      </div>
    );
  }

  if (!hydrated) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-20 text-center text-sm" style={{ color: MUTED }}>
        Loading your cart…
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-14 md:py-20">
        <div className={`${card} p-8 md:p-12 text-center`}>
          <span
            className="h-16 w-16 mx-auto rounded-full flex items-center justify-center text-3xl mb-5"
            style={{ backgroundColor: ICON_BG }}
            aria-hidden
          >
            🛒
          </span>
          <h1 className="font-serif text-2xl md:text-3xl font-black mb-2" style={{ color: INK }}>
            Nothing to Checkout
          </h1>
          <p className="mb-8" style={{ color: MUTED }}>
            Your cart is empty.
          </p>
          <Link href="/shop" className={`${primaryButton} px-7 py-3.5`}>
            Browse Cakes <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <PageHeader
        eyebrow="Almost there"
        title="Checkout"
        subtitle="Tell us where to deliver your cake and we will take care of the rest."
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Delivery form */}
          <div className={`${card} lg:col-span-3 p-6 md:p-8`}>
            <form onSubmit={handleSubmit} className="space-y-7">
              <div>
                <h2 className="font-serif text-2xl font-black mb-5" style={{ color: INK }}>
                  Delivery Details
                </h2>
                <div className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="co-first" className={labelClass}>
                        First Name
                      </label>
                      <input
                        id="co-first"
                        type="text"
                        name="firstName"
                        required
                        value={form.firstName}
                        onChange={handleChange}
                        className={field}
                      />
                    </div>
                    <div>
                      <label htmlFor="co-last" className={labelClass}>
                        Last Name
                      </label>
                      <input
                        id="co-last"
                        type="text"
                        name="lastName"
                        required
                        value={form.lastName}
                        onChange={handleChange}
                        className={field}
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="co-email" className={labelClass}>
                        Email
                      </label>
                      <input
                        id="co-email"
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        className={field}
                      />
                    </div>
                    <div>
                      <label htmlFor="co-phone" className={labelClass}>
                        Phone
                      </label>
                      <input
                        id="co-phone"
                        type="tel"
                        name="phone"
                        required
                        value={form.phone}
                        onChange={handleChange}
                        className={field}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="co-address" className={labelClass}>
                      Street Address
                    </label>
                    <input
                      id="co-address"
                      type="text"
                      name="address"
                      required
                      value={form.address}
                      onChange={handleChange}
                      className={field}
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="co-city" className={labelClass}>
                        City
                      </label>
                      <input
                        id="co-city"
                        type="text"
                        name="city"
                        required
                        value={form.city}
                        onChange={handleChange}
                        className={field}
                      />
                    </div>
                    <div>
                      <label htmlFor="co-postcode" className={labelClass}>
                        Postcode
                      </label>
                      <input
                        id="co-postcode"
                        type="text"
                        name="postcode"
                        required
                        value={form.postcode}
                        onChange={handleChange}
                        className={field}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="co-date" className={labelClass}>
                      Preferred Delivery Date
                    </label>
                    <input
                      id="co-date"
                      type="date"
                      name="deliveryDate"
                      required
                      value={form.deliveryDate}
                      onChange={handleChange}
                      className={field}
                    />
                  </div>
                  <div>
                    <label htmlFor="co-notes" className={labelClass}>
                      Order Notes (optional)
                    </label>
                    <textarea
                      id="co-notes"
                      name="notes"
                      rows={3}
                      value={form.notes}
                      onChange={handleChange}
                      placeholder="Any special instructions..."
                      className={`${field} resize-none`}
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-[#f6e4e4] pt-6">
                <h3 className="font-serif text-xl font-black mb-3" style={{ color: INK }}>
                  Payment
                </h3>
                <p
                  className="text-sm rounded-2xl px-4 py-3 mb-5 leading-relaxed"
                  style={{ backgroundColor: ICON_BG, color: MUTED }}
                >
                  This is a demo checkout. No real payment will be processed.
                </p>
                <button type="submit" className={`${primaryButton} w-full py-4`}>
                  Place Order — £{(totalPrice + 5).toFixed(2)}
                </button>
              </div>
            </form>
          </div>

          {/* Order summary */}
          <div className={`${card} lg:col-span-2 p-6 md:p-8 lg:sticky lg:top-28`}>
            <span className={eyebrow} style={{ color: ACCENT }}>
              Your cakes
            </span>
            <h2 className="font-serif text-2xl font-black mt-2 mb-5" style={{ color: INK }}>
              Order Summary
            </h2>
            <ul className="space-y-4 pb-5 border-b border-[#f6e4e4]">
              {items.map((item) => (
                <li key={item.id} className="flex gap-3">
                  <div
                    className="h-14 w-14 rounded-xl overflow-hidden shrink-0"
                    style={{ backgroundColor: ICON_BG }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-3 text-sm">
                      <span className="font-semibold" style={{ color: INK }}>
                        {item.name}{" "}
                        <span className="whitespace-nowrap" style={{ color: MUTED, fontWeight: 400 }}>
                          × {item.quantity}
                        </span>
                      </span>
                      <span className="font-medium whitespace-nowrap" style={{ color: INK }}>
                        £{(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                    {item.details && (
                      <p className="text-xs mt-1 leading-relaxed" style={{ color: MUTED }}>
                        {item.details}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <div className="pt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <span style={{ color: MUTED }}>Subtotal</span>
                <span style={{ color: INK }}>£{totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: MUTED }}>Delivery</span>
                <span style={{ color: INK }}>£5.00</span>
              </div>
            </div>
            <div className="border-t border-[#f6e4e4] mt-4 pt-4 flex justify-between items-baseline">
              <span className="font-semibold" style={{ color: INK }}>
                Total
              </span>
              <span className="font-serif text-2xl font-black" style={{ color: ACCENT }}>
                £{(totalPrice + 5).toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

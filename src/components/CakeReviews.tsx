"use client";

import { useEffect, useState } from "react";

type Review = {
  id: string;
  name: string;
  rating: number;
  text: string;
  createdAt: string;
};

type ReviewSummary = {
  reviews: Review[];
  average: number;
  count: number;
};

function formatDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function Stars({
  rating,
  size = "text-lg",
}: {
  rating: number;
  size?: string;
}) {
  return (
    <span className={`flex gap-0.5 ${size}`} aria-hidden>
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          style={{ color: n <= rating ? "#ec4b67" : "#f0d6d9" }}
        >
          ★
        </span>
      ))}
    </span>
  );
}

export default function CakeReviews({
  productId,
  productName,
}: {
  productId: string;
  productName: string;
}) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [average, setAverage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [posted, setPosted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Load reviews saved on the server, so every visitor sees the same list.
  useEffect(() => {
    let active = true;

    fetch(`/api/reviews?productId=${encodeURIComponent(productId)}`, {
      cache: "no-store",
    })
      .then(async (res) => {
        if (!res.ok) throw new Error("Could not load reviews.");
        return (await res.json()) as ReviewSummary;
      })
      .then((data) => {
        if (!active) return;
        setReviews(data.reviews);
        setAverage(data.average);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setLoadError(true);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [productId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanText = text.trim();
    if (!cleanName || !cleanText) {
      setError("Please add your name and a short review.");
      setPosted(false);
      return;
    }

    setSubmitting(true);
    setError("");
    setPosted(false);

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId,
          name: cleanName,
          rating,
          text: cleanText,
        }),
      });

      const data: unknown = await res.json().catch(() => null);

      if (!res.ok) {
        const message =
          typeof data === "object" &&
          data !== null &&
          typeof (data as { error?: unknown }).error === "string"
            ? (data as { error: string }).error
            : "Your review could not be saved. Please try again.";
        setError(message);
        return;
      }

      const summary = data as ReviewSummary;
      setReviews(summary.reviews);
      setAverage(summary.average);
      setLoadError(false);
      setName("");
      setRating(5);
      setText("");
      setError("");
      setPosted(true);
    } catch {
      setError("Your review could not be saved. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid lg:grid-cols-5 gap-6 items-start">
      {/* Review form */}
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-2 bg-white rounded-3xl border border-[#f6e4e4] shadow-[0_2px_18px_rgba(236,75,103,0.05)] p-6 md:p-8"
      >
        <h3
          className="font-serif text-xl font-black leading-tight"
          style={{ color: "#1f1f1f" }}
        >
          Write a review
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed" style={{ color: "#6b6b6b" }}>
          Tried {productName}? Share what you thought with other cake lovers.
        </p>

        <div className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="review-name"
              className="block text-sm font-semibold mb-2"
              style={{ color: "#1f1f1f" }}
            >
              Your name
            </label>
            <input
              id="review-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={40}
              required
              placeholder="e.g. Mia R."
              className="w-full rounded-2xl border px-4 py-3 text-sm focus:outline-none focus:ring-2"
              style={{ borderColor: "#f0d6d9", color: "#1f1f1f" }}
            />
          </div>

          <fieldset>
            <legend
              className="block text-sm font-semibold mb-2"
              style={{ color: "#1f1f1f" }}
            >
              Your rating
            </legend>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setRating(n)}
                  aria-label={`${n} ${n === 1 ? "star" : "stars"}`}
                  aria-pressed={rating === n}
                  className="text-2xl leading-none transition-transform hover:scale-110"
                  style={{ color: n <= rating ? "#ec4b67" : "#f0d6d9" }}
                >
                  ★
                </button>
              ))}
              <span className="ml-2 text-sm" style={{ color: "#6b6b6b" }}>
                {rating} / 5
              </span>
            </div>
          </fieldset>

          <div>
            <label
              htmlFor="review-text"
              className="block text-sm font-semibold mb-2"
              style={{ color: "#1f1f1f" }}
            >
              Your review
            </label>
            <textarea
              id="review-text"
              rows={4}
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={500}
              required
              placeholder="How did it taste? How did it look on the day?"
              className="w-full rounded-2xl border px-4 py-3 text-sm focus:outline-none focus:ring-2 resize-none"
              style={{ borderColor: "#f0d6d9", color: "#1f1f1f" }}
            />
            <p className="mt-1 text-xs" style={{ color: "#6b6b6b" }}>
              {text.length}/500 characters
            </p>
          </div>
        </div>

        {error && (
          <p
            className="mt-4 text-sm rounded-2xl px-4 py-3"
            role="alert"
            style={{ backgroundColor: "#fdf0f1", color: "#c0334b" }}
          >
            {error}
          </p>
        )}

        {posted && !error && (
          <p
            className="mt-4 text-sm rounded-2xl px-4 py-3"
            role="status"
            style={{ backgroundColor: "#fdf0f1", color: "#1f1f1f" }}
          >
            Thank you! Your review is now shown here.
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full mt-5 py-3.5 rounded-full text-white font-semibold transition-opacity hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
          style={{ backgroundColor: "#ec4b67" }}
        >
          {submitting ? "Posting…" : "Post review"}
        </button>
        <p className="mt-3 text-center text-xs" style={{ color: "#6b6b6b" }}>
          Your review is saved on our server and shown to every visitor.
        </p>
      </form>

      {/* Review list */}
      <div className="lg:col-span-3 space-y-4">
        <div className="flex items-center justify-between gap-4 rounded-3xl border border-[#f6e4e4] bg-white px-6 py-4 shadow-[0_2px_18px_rgba(236,75,103,0.05)]">
          <h3
            className="font-serif text-xl font-black leading-tight"
            style={{ color: "#1f1f1f" }}
          >
            Customer reviews
          </h3>
          {!loading && !loadError && reviews.length > 0 && (
            <span className="flex items-center gap-2 shrink-0">
              <Stars rating={Math.round(average)} size="text-base" />
              <span className="text-sm" style={{ color: "#6b6b6b" }}>
                {average.toFixed(1)} · {reviews.length}{" "}
                {reviews.length === 1 ? "review" : "reviews"}
              </span>
            </span>
          )}
        </div>

        {loading ? (
          <div
            className="rounded-3xl border border-[#f6e4e4] bg-white px-6 py-10 text-center text-sm"
            style={{ color: "#6b6b6b" }}
          >
            Loading reviews…
          </div>
        ) : loadError ? (
          <div
            className="rounded-3xl border border-[#f6e4e4] bg-white px-6 py-10 text-center text-sm"
            style={{ color: "#6b6b6b" }}
            role="alert"
          >
            Reviews could not load. Please refresh the page to try again.
          </div>
        ) : reviews.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[#f0d6d9] bg-white px-6 py-12 text-center">
            <span className="block text-3xl mb-2" aria-hidden>
              ✍️
            </span>
            <p className="font-serif text-lg font-black" style={{ color: "#1f1f1f" }}>
              No reviews yet
            </p>
            <p className="mt-1 text-sm" style={{ color: "#6b6b6b" }}>
              Be the first to tell people about this cake. Use the form to post your review.
            </p>
          </div>
        ) : (
          <ul className="space-y-4">
            {reviews.map((r) => (
              <li
                key={r.id}
                className="bg-white rounded-3xl p-6 border border-[#f6e4e4] shadow-[0_2px_18px_rgba(236,75,103,0.05)]"
              >
                <div className="flex items-center justify-between gap-4 mb-3">
                  <Stars rating={r.rating} />
                  <span className="text-xs" style={{ color: "#9a9a9a" }}>
                    {formatDate(r.createdAt)}
                  </span>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "#6b6b6b" }}>
                  {r.text}
                </p>
                <div className="mt-5 pt-4 border-t border-[#f6e4e4] flex items-center gap-3">
                  <span
                    className="h-9 w-9 rounded-full flex items-center justify-center text-sm font-semibold"
                    style={{ backgroundColor: "#fdf0f1", color: "#ec4b67" }}
                  >
                    {r.name.charAt(0).toUpperCase()}
                  </span>
                  <span className="text-sm font-semibold" style={{ color: "#1f1f1f" }}>
                    {r.name}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

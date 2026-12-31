import { connection } from "next/server";
import { products } from "@/lib/products";
import { addReview, getReviews } from "@/lib/reviews";

const MAX_NAME = 40;
const MAX_TEXT = 500;

function isValidProductId(id: string): boolean {
  return products.some((p) => p.id === id);
}

export async function GET(request: Request) {
  // Read the latest reviews on every request, never at build time.
  await connection();

  const { searchParams } = new URL(request.url);
  const productId = searchParams.get("productId") ?? "";

  if (!isValidProductId(productId)) {
    return Response.json({ error: "Unknown cake." }, { status: 404 });
  }

  try {
    const summary = await getReviews(productId);
    return Response.json(summary);
  } catch {
    return Response.json(
      { error: "Reviews could not be loaded. Please try again." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  if (typeof body !== "object" || body === null) {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const data = body as Record<string, unknown>;
  const productId = typeof data.productId === "string" ? data.productId : "";
  const name = (typeof data.name === "string" ? data.name : "").trim();
  const text = (typeof data.text === "string" ? data.text : "").trim();
  const rating = typeof data.rating === "number" ? data.rating : NaN;

  if (!isValidProductId(productId)) {
    return Response.json({ error: "Unknown cake." }, { status: 404 });
  }
  if (!name || !text) {
    return Response.json(
      { error: "Please add your name and a short review." },
      { status: 400 }
    );
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return Response.json(
      { error: "Please choose a rating from 1 to 5 stars." },
      { status: 400 }
    );
  }
  if (name.length > MAX_NAME || text.length > MAX_TEXT) {
    return Response.json(
      { error: "Your review is too long." },
      { status: 400 }
    );
  }

  try {
    const summary = await addReview({ productId, name, rating, text });
    return Response.json(summary, { status: 201 });
  } catch {
    return Response.json(
      { error: "Your review could not be saved. Please try again." },
      { status: 500 }
    );
  }
}

import { getStore } from "@netlify/blobs";
import { randomUUID } from "node:crypto";

export type Review = {
  id: string;
  name: string;
  rating: number;
  text: string;
  createdAt: string;
};

export type ReviewSummary = {
  reviews: Review[];
  average: number;
  count: number;
};

// Reviews are stored in Netlify Blobs when the site runs on Netlify.
// Local development (plain `next dev`) has no Netlify context, so it
// falls back to a local SQLite file in `data/reviews.db`.

function hasNetlifyContext(): boolean {
  return Boolean(
    process.env.NETLIFY_BLOBS_CONTEXT ||
      process.env.NETLIFY_SITE_ID ||
      process.env.NETLIFY
  );
}

function summarize(reviews: Review[]): ReviewSummary {
  const sorted = [...reviews].sort((a, b) =>
    a.createdAt < b.createdAt ? 1 : a.createdAt > b.createdAt ? -1 : 0
  );
  const average =
    sorted.length > 0
      ? sorted.reduce((sum, r) => sum + r.rating, 0) / sorted.length
      : 0;
  return { reviews: sorted, average, count: sorted.length };
}

// ---------- Netlify Blobs store ----------

function getBlobStore() {
  return getStore({ name: "reviews", consistency: "strong" });
}

function blobKey(productId: string, reviewId: string): string {
  return `${productId}/${reviewId}`;
}

function isReview(value: unknown): value is Review {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.id === "string" &&
    typeof v.name === "string" &&
    typeof v.rating === "number" &&
    typeof v.text === "string" &&
    typeof v.createdAt === "string"
  );
}

async function getReviewsFromBlobs(productId: string): Promise<ReviewSummary> {
  const store = getBlobStore();
  const { blobs } = await store.list({ prefix: `${productId}/` });

  const loaded = await Promise.all(
    blobs.map((b) =>
      store.get(b.key, { type: "json", consistency: "strong" })
    )
  );

  return summarize(loaded.filter(isReview));
}

async function addReviewToBlobs(input: {
  productId: string;
  name: string;
  rating: number;
  text: string;
}): Promise<ReviewSummary> {
  const review: Review = {
    id: randomUUID(),
    name: input.name,
    rating: input.rating,
    text: input.text,
    createdAt: new Date().toISOString(),
  };

  await getBlobStore().setJSON(
    blobKey(input.productId, review.id),
    review
  );

  return getReviewsFromBlobs(input.productId);
}

// ---------- Local development store (SQLite) ----------

type SqliteDb = import("node:sqlite").DatabaseSync;
type ReviewRow = {
  id: string;
  name: string;
  rating: number;
  text: string;
  created_at: string;
};

const globalForReviews = globalThis as unknown as {
  __bloomReviewsDb?: SqliteDb;
};

async function getLocalDb(): Promise<SqliteDb> {
  if (!globalForReviews.__bloomReviewsDb) {
    const { DatabaseSync } = await import("node:sqlite");
    const fs = await import("node:fs");
    const path = await import("node:path");
    const dir = path.join(process.cwd(), "data");
    fs.mkdirSync(dir, { recursive: true });
    const db = new DatabaseSync(path.join(dir, "reviews.db"));
    db.exec(`
      CREATE TABLE IF NOT EXISTS reviews (
        id TEXT PRIMARY KEY,
        product_id TEXT NOT NULL,
        name TEXT NOT NULL,
        rating INTEGER NOT NULL,
        text TEXT NOT NULL,
        created_at TEXT NOT NULL
      );
      CREATE INDEX IF NOT EXISTS reviews_product_id ON reviews (product_id);
    `);
    globalForReviews.__bloomReviewsDb = db;
  }
  return globalForReviews.__bloomReviewsDb;
}

async function getReviewsFromLocal(productId: string): Promise<ReviewSummary> {
  const db = await getLocalDb();
  const rows = db
    .prepare(
      `SELECT id, name, rating, text, created_at
       FROM reviews
       WHERE product_id = ?
       ORDER BY created_at DESC, rowid DESC`
    )
    .all(productId) as ReviewRow[];

  return summarize(
    rows.map((row) => ({
      id: row.id,
      name: row.name,
      rating: row.rating,
      text: row.text,
      createdAt: row.created_at,
    }))
  );
}

async function addReviewToLocal(input: {
  productId: string;
  name: string;
  rating: number;
  text: string;
}): Promise<ReviewSummary> {
  const db = await getLocalDb();
  const review: Review = {
    id: randomUUID(),
    name: input.name,
    rating: input.rating,
    text: input.text,
    createdAt: new Date().toISOString(),
  };

  db.prepare(
    `INSERT INTO reviews (id, product_id, name, rating, text, created_at)
     VALUES (?, ?, ?, ?, ?, ?)`
  ).run(
    review.id,
    input.productId,
    review.name,
    review.rating,
    review.text,
    review.createdAt
  );

  return getReviewsFromLocal(input.productId);
}

// ---------- Public API ----------

export async function getReviews(productId: string): Promise<ReviewSummary> {
  return hasNetlifyContext()
    ? getReviewsFromBlobs(productId)
    : getReviewsFromLocal(productId);
}

export async function addReview(input: {
  productId: string;
  name: string;
  rating: number;
  text: string;
}): Promise<ReviewSummary> {
  return hasNetlifyContext()
    ? addReviewToBlobs(input)
    : addReviewToLocal(input);
}

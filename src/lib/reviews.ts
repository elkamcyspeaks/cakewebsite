import { DatabaseSync } from "node:sqlite";
import { randomUUID } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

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

type ReviewRow = {
  id: string;
  name: string;
  rating: number;
  text: string;
  created_at: string;
};

// Reuse one database connection across hot reloads and requests.
const globalForReviews = globalThis as unknown as {
  __bloomReviewsDb?: DatabaseSync;
};

function getDb(): DatabaseSync {
  if (!globalForReviews.__bloomReviewsDb) {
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

function toReview(row: ReviewRow): Review {
  return {
    id: row.id,
    name: row.name,
    rating: row.rating,
    text: row.text,
    createdAt: row.created_at,
  };
}

export function getReviews(productId: string): ReviewSummary {
  const rows = getDb()
    .prepare(
      `SELECT id, name, rating, text, created_at
       FROM reviews
       WHERE product_id = ?
       ORDER BY created_at DESC, rowid DESC`
    )
    .all(productId) as ReviewRow[];

  const reviews = rows.map(toReview);
  const average =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : 0;

  return { reviews, average, count: reviews.length };
}

export function addReview(input: {
  productId: string;
  name: string;
  rating: number;
  text: string;
}): ReviewSummary {
  const review: Review = {
    id: randomUUID(),
    name: input.name,
    rating: input.rating,
    text: input.text,
    createdAt: new Date().toISOString(),
  };

  getDb()
    .prepare(
      `INSERT INTO reviews (id, product_id, name, rating, text, created_at)
       VALUES (?, ?, ?, ?, ?, ?)`
    )
    .run(
      review.id,
      input.productId,
      review.name,
      review.rating,
      review.text,
      review.createdAt
    );

  return getReviews(input.productId);
}

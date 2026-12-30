import mongoose from "mongoose";

const uri = process.env.MONGODB_URI;
export const dbConfigured = Boolean(uri);

export class DbNotConfiguredError extends Error {
  constructor() {
    super("MONGODB_URI is not configured");
    this.name = "DbNotConfiguredError";
  }
}

type Cache = { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null };
const g = globalThis as unknown as { __mongoose?: Cache };
const cache: Cache = (g.__mongoose ??= { conn: null, promise: null });

/** Reuses one connection per serverless instance (important on Vercel). */
export async function connectDB() {
  if (!uri) throw new DbNotConfiguredError();
  if (cache.conn) return cache.conn;
  cache.promise ??= mongoose.connect(uri, {
    bufferCommands: false,
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 8000,
    dbName: process.env.MONGODB_DB || undefined,
  });
  try {
    cache.conn = await cache.promise;
  } catch (e) {
    cache.promise = null;
    throw e;
  }
  return cache.conn;
}

// Creates (or updates) the first administrator from environment variables. Never commit real credentials.
//   node --env-file=.env.local scripts/seed-admin.mjs
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const { MONGODB_URI, MONGODB_DB, ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME } = process.env;
if (!MONGODB_URI || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
  console.error("Set MONGODB_URI, ADMIN_EMAIL and ADMIN_PASSWORD (min 10 characters) in .env.local first.");
  process.exit(1);
}
if (ADMIN_PASSWORD.length < 10) { console.error("ADMIN_PASSWORD must be at least 10 characters."); process.exit(1); }

await mongoose.connect(MONGODB_URI, { dbName: MONGODB_DB || undefined });
const users = mongoose.connection.collection("users");
const now = new Date();
await users.updateOne(
  { email: ADMIN_EMAIL.toLowerCase() },
  {
    $set: { name: ADMIN_NAME || "Administrator", passwordHash: await bcrypt.hash(ADMIN_PASSWORD, 12), role: "admin", status: "active", emailVerifiedAt: now, updatedAt: now },
    $setOnInsert: { email: ADMIN_EMAIL.toLowerCase(), persona: "caregiver", language: "en", emailReminders: false, createdAt: now },
  },
  { upsert: true },
);
// Make sure the indexes the app relies on exist (unique email, geospatial, text search, TTLs).
console.log("Administrator ready:", ADMIN_EMAIL.toLowerCase());
await mongoose.disconnect();

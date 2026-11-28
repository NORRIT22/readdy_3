import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });
dotenv.config();

import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    // Schema changes should use Neon's direct (unpooled) connection.
    // The application itself continues to use the pooled DATABASE_URL.
    url: process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL!,
  },
});

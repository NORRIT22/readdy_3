import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });
dotenv.config();

import { neon } from "@neondatabase/serverless";

async function checkDatabase() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error(
      "DATABASE_URL is missing. Copy .env.example to .env.local and add the Neon pooled connection string."
    );
  }

  const sql = neon(databaseUrl);

  const rows = await sql`
    SELECT
      current_database() AS database,
      current_user AS role,
      current_timestamp AS server_time
  `;

  console.log("Neon connection successful.");
  console.log(rows[0]);
}

checkDatabase().catch((error: unknown) => {
  console.error("Neon connection check failed.");
  console.error(error);
  process.exitCode = 1;
});

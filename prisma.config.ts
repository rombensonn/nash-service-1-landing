import "dotenv/config";
import { defineConfig } from "prisma/config";

const lifecycleEvent = process.env.npm_lifecycle_event || "";
const allowsWithoutDatabase =
  lifecycleEvent === "postinstall" ||
  lifecycleEvent === "prisma:generate" ||
  lifecycleEvent === "prisma:validate";

if (!process.env.DATABASE_URL && !allowsWithoutDatabase) {
  throw new Error("DATABASE_URL is required for Prisma database commands. Set it in .env before running migrations.");
}

const databaseUrl = process.env.DATABASE_URL || "postgresql://prisma-generate:prisma-generate@localhost:5432/prisma_generate";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations"
  },
  datasource: {
    url: databaseUrl
  }
});

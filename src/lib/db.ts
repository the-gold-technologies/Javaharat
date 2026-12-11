import "server-only";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

/** One Prisma client per server process (dev hot-reload would otherwise open new pools). */
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createClient() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL is not set (see .env.example).");
  return new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
}

const cached = globalForPrisma.prisma;
const hasLatestModels =
  cached != null &&
  "adminUser" in cached &&
  "siteCrawlConfig" in cached &&
  "contactEnquiry" in cached;

export const db = hasLatestModels ? cached : createClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;

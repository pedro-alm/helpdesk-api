import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";

// No Prisma 7, passamos as opções diretamente para o PrismaLibSql
const adapter = new PrismaLibSql({
  url: process.env.DATABASE_URL || "file:dev.db",
});

export const prisma = new PrismaClient({ adapter });
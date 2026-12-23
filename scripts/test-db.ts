import { prisma } from "../src/lib/db";

async function main() {
  try {
    const result = await prisma.$queryRaw`SELECT 1`;

    console.log("Database connected successfully!");
    console.log(result);
  } catch (error) {
    console.error("Database connection failed:", error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
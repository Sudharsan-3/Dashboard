import { PrismaClient } from "@prisma/client";
export const prisma = new PrismaClient()

// Graceful shutdown (12-Factor “Disposability”)
process.on("SIGTERM", async () => {
    console.log("SIGTERM received -> disconnecting Prisma...");
    await prisma.$disconnect();
    process.exit(0);
  });
  
  process.on("SIGINT", async () => {
    console.log("CTRL+C -> disconnecting Prisma...");
    await prisma.$disconnect();
    process.exit(0);
  });

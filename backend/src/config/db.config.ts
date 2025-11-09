import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient({ log: ["error", "query"] });

export default prisma;

// Command to migrate Schema changes: npx prisma migrate dev --name=nameOfMigration
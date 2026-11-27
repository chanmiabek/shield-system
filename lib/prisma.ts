import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };
export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    datasources: {
      db: {
        url:
          process.env.DATABASE_URL ||
          'postgresql://postgres:postgres@127.0.0.1:5432/communityshield',
      },
    },
  });
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

import { PrismaClient } from '@prisma/client';
import { env } from './env';

/**
 * Singleton PrismaClient Instance
 * Prevents multiple client connections during hot-reloading in development.
 */
const globalForPrisma = globalThis as unknown as {
  nextPrisma?: PrismaClient;
};

export const prisma =
  globalForPrisma.nextPrisma ||
  new PrismaClient({
    log:
      env.NODE_ENV === 'development'
        ? ['warn', 'error']
        : ['error'],
  });

if (env.NODE_ENV !== 'production') {
  globalForPrisma.nextPrisma = prisma;
}

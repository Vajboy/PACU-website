/**
 * Singleton Prisma Client
 *
 * Centralising PrismaClient here prevents multiple connection pools
 * being created when multiple modules import it — critical for production.
 */
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'warn', 'error'] : ['error'],
});

export default prisma;

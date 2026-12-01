import { PrismaClient } from '@prisma/client'

// PrismaClient is attached to the `global` object in development to prevent
// exhausting your database connection limit.
//
// Learn more:
// https://pris.ly/d/help/next-js-best-practices

/**
 * DATABASE_URL points at Supabase's session pooler, which allows only a few
 * client connections in total. Prisma's default pool is (2 × CPUs + 1) per
 * instance, so one server on a 20-core machine, a parallel build, or a few
 * Vercel functions could take every slot and lock the site out ("Can't
 * reach database server"). Cap each instance unless the URL sets a limit.
 */
function databaseUrl(): string | undefined {
  const raw = process.env.DATABASE_URL
  if (!raw || /[?&]connection_limit=/.test(raw)) return raw
  return `${raw}${raw.includes('?') ? '&' : '?'}connection_limit=2`
}

const prismaClientSingleton = () => {
  const url = databaseUrl()
  return new PrismaClient(url ? { datasources: { db: { url } } } : undefined)
}

declare global {
  var prisma: undefined | ReturnType<typeof prismaClientSingleton>
}

const prisma = globalThis.prisma ?? prismaClientSingleton()

export default prisma

if (process.env.NODE_ENV !== 'production') globalThis.prisma = prisma

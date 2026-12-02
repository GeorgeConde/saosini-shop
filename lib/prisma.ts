import { PrismaClient } from '@prisma/client'

/**
 * DATABASE_URL points at Supabase's *session* pooler (port 5432), which only
 * allows a handful of client connections in total: a local server, a build
 * or a few Vercel functions could take every slot and lock the site out
 * ("Can't reach database server"). The same host also runs the
 * *transaction* pooler on port 6543, which shares connections between
 * requests and is the mode Supabase recommends for serverless. We switch to
 * it here (pgbouncer=true turns off prepared statements, which that mode
 * needs) and keep each instance's pool small. Migrations keep using
 * DIRECT_URL. Set connection_limit or port 6543 in the env to override.
 */
export function databaseUrl(raw = process.env.DATABASE_URL): string | undefined {
  if (!raw) return raw
  try {
    const u = new URL(raw)
    if (u.hostname.endsWith('pooler.supabase.com') && u.port === '5432') {
      u.port = '6543'
      u.searchParams.set('pgbouncer', 'true')
    }
    if (!u.searchParams.has('connection_limit')) u.searchParams.set('connection_limit', '3')
    return u.toString()
  } catch {
    return raw
  }
}

const prismaClientSingleton = () => {
  const url = databaseUrl()
  return new PrismaClient(url ? { datasources: { db: { url } } } : undefined)
}

declare global {
  var prisma: undefined | ReturnType<typeof prismaClientSingleton>
}

// One client per server process, in production too: bundled server chunks
// may evaluate this module more than once, and each copy would open its own
// pool.
const prisma = globalThis.prisma ?? prismaClientSingleton()
globalThis.prisma = prisma

export default prisma

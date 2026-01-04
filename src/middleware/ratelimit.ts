import type { MiddlewareHandler } from 'hono'

const store = new Map<string, { count: number; time: number }>()

export const rateLimit: MiddlewareHandler = async (c, next) => {
  const ip = c.req.header('x-forwarded-for') ?? 'unknown'
  const now = Date.now()

  const data = store.get(ip) ?? { count: 0, time: now }

  if (now - data.time > 60_000) {
    store.set(ip, { count: 1, time: now })
    return next()
  }

  if (data.count > 100) {
    return c.json({ message: 'Too many requests' }, 429)
  }

  data.count++
  store.set(ip, data)
  await next()
}

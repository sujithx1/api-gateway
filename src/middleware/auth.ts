import { jwtVerify } from 'jose'
import type { MiddlewareHandler } from 'hono'
import { env } from '../config/env'

export const authMiddleware: MiddlewareHandler = async (c, next) => {
  const auth = c.req.header('authorization')
  if (!auth) {
    return c.json({ message: 'Unauthorized' }, 401)
  }

  const token = auth.replace('Bearer ', '')

  try {
    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(env.JWT_SECRET)
    )

    // attach user info for backend
    c.set('user', payload)

    await next()
  } catch {
    return c.json({ message: 'Invalid token' }, 401)
  }
}

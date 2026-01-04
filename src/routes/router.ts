import { Hono } from 'hono'
import { proxy } from 'hono/proxy'
import { authMiddleware } from '../middleware/auth'


export const routes = new Hono()



routes.all('/auth/*', async (c) => {
  return proxy(`http://auth-service:3001${c.req.path}`, c.req)
})


routes.use('/rate/*', authMiddleware)
routes.all('/rate/*',async (c) => proxy(`http://rate-service:3002${c.req.path}`, c.req))

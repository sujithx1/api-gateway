import { serve } from 'bun'
import { Hono } from 'hono'
import { env } from './config/env'
import { rateLimit } from './middleware/ratelimit'
import { routes } from './routes/router'
import { logger } from './middleware/logger'
const app = new Hono()

app.use('*', logger)
app.use('*', rateLimit)
app.route('/', routes)

serve({
  fetch: app.fetch,
  port: env.PORT,
})

console.log(`🚀 API Gateway running on port ${env.PORT}`)

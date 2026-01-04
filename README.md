# 🚪 API Gateway (Bun + Hono)

A lightweight, scalable **API Gateway** built with **Bun** and **Hono** to handle authentication, routing, and traffic control for a microservices architecture.

This gateway is designed specifically to solve:
- Mobile app calling multiple backend services
- Duplicated authentication logic
- Redirect-based login issues
- Scaling and service discovery problems

---

## 🧠 Architecture Overview

```
Client (Mobile / Web)
   ↓
API Gateway (Bun + Hono)
   ↓
Service Discovery (DNS / Kubernetes)
   ↓
Backend Services (Auth, Rate, Order, etc.)
```

- **Single public entry point**
- Backend services are **never exposed**
- Gateway is **stateless & horizontally scalable**

---

## ✨ Features

### ✅ Implemented
- JWT Authentication (mobile-friendly)
- Path-based routing
- Reverse proxy to backend services
- Service discovery via DNS (Docker / Kubernetes)
- Centralized logging
- Basic rate limiting
- Type-safe Hono setup

### 🛠 Planned / Optional
- Redis-based rate limiting
- Refresh token support
- Circuit breaker
- Metrics (Prometheus)
- Request validation
- API versioning

---

## 📁 Project Structure

```
api-gateway/
├── src/
│   ├── index.ts              # App entry point
│   ├── config/
│   │   └── env.ts             # Environment config
│   ├── middlewares/
│   │   ├── auth.ts            # JWT authentication
│   │   ├── rateLimit.ts       # Rate limiting
│   │   └── logger.ts          # Request logging
│   └── routes/
│       └── routes.ts          # Routing + proxy
├── Dockerfile
├── .env
└── README.md
```

---

## 🔐 Authentication Flow

1. Client logs in via `/auth/login`
2. Auth service returns a **JWT**
3. Client sends JWT in `Authorization` header
4. API Gateway:
   - Validates JWT
   - Injects user info into headers
5. Backend services trust the gateway

> Backend services **do not** validate JWTs themselves.

---

## 🧭 Routing Strategy

| Route Prefix | Backend Service |
|-------------|----------------|
| `/auth/*`   | auth-service |
| `/rate/*`   | rate-service |
| `/order/*`  | order-service |

Example:
```
GET /rate/list → rate-service
```

Routing is done using **service names**, not IPs.

---
<!-- 
## 🌐 Service Discovery

This gateway relies on **platform-level service discovery**:

- Docker Compose → Internal DNS
- Kubernetes → Built-in DNS + Service Load Balancing

Example:
```
http://rate-service:3002
```

The gateway:
- Never hardcodes IPs
- Never load-balances manually
- Automatically works with scaling & restarts -->

---

## 🚀 Getting Started

### 1️⃣ Install dependencies
```bash
bun install
```

### 2️⃣ Configure environment
Create `.env`:
```env
PORT=3000
JWT_SECRET=super_secret_key
```

### 3️⃣ Run locally
```bash
bun run src/index.ts
```

Gateway runs at:
```
http://localhost:3000
```

---

## 🐳 Docker Support

### Build image
```bash
docker build -t api-gateway .
```

### Run container
```bash
docker run -p 3000:3000 api-gateway
```

---

## ⚠️ What This Gateway Does NOT Do

- ❌ Business logic
- ❌ Database access
- ❌ Session storage
- ❌ Stateful processing

This keeps the gateway **fast, scalable, and safe**.

---

## 🧩 Why This Design Works

- Mobile-friendly (no redirects)
- Centralized auth & security
- Clean microservice boundaries
- Easy horizontal scaling
- Industry-standard architecture

---

## 📌 Next Steps

- Add Redis for distributed rate limiting
- Add refresh token support
- Add Kubernetes deployment YAML
- Add health check & metrics endpoints

---

## 🧾 TL;DR

- One public API endpoint
- Gateway handles auth & routing
- Services stay simple
- Service discovery handles scaling
- Load balancer forwards traffic

---

Built with ❤️ using **Bun + Hono**
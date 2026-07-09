# OneFund Backend API

Clean Architecture · Node.js · PostgreSQL · Redis  
Built to serve the OneFund Flutter MVVM application.

---

## Architecture

```
src/
├── app.js                        # Express app + middleware bootstrap
├── routes/index.js               # API v1 router
├── core/
│   ├── config/env.js             # Environment config (single source of truth)
│   ├── database/knex.js          # Database connection (Knex + PostgreSQL)
│   │   ├── migrations/           # Versioned schema migrations
│   │   ├── seed.js               # Development seed data
│   │   └── migrate.js            # Migration runner
│   ├── logger/                   # Winston structured logger
│   ├── cache/redis.js            # Redis cache (non-fatal fallback)
│   ├── security/jwt.js           # JWT sign/verify
│   ├── security/password.js      # bcrypt hash/compare
│   ├── exceptions/AppError.js    # Domain error hierarchy
│   ├── helpers/response.js       # Standardised API response format
│   ├── helpers/pagination.js     # Pagination utilities
│   ├── middleware/               # authenticate, authorize, validate, errorHandler, rateLimiter
│   ├── constants/                # ORDER_STATUS, ROLES, CACHE_KEYS
│   └── services/EmailService.js  # Nodemailer wrapper
└── modules/
    ├── auth/
    ├── dashboard/
    ├── orders/
    ├── customers/
    ├── reports/
    └── settings/
```

Each module follows:
```
module/
├── api/
│   ├── controllers/   # Thin — delegates to use cases only
│   ├── routes/        # Express router with middleware chain
│   └── validators/    # express-validator rules
├── application/
│   ├── usecases/      # Fat — all business logic lives here
│   └── dto/           # Request/response shapes (documentation)
├── domain/
│   ├── entities/      # Pure domain objects, no DB imports
│   └── repositories/  # Interfaces (contracts)
├── data/
│   ├── models/        # Table name constants
│   ├── datasource/    # Raw query layer (reports aggregations)
│   └── repositories/  # Concrete implementations
├── presentation/
│   └── mappers/       # DB row → Domain Entity → Response DTO
└── tests/             # Unit + integration tests
```

---

## Quick Start

```bash
# 1. Clone and install
cd server
npm install

# 2. Configure environment
cp .env.example .env
# Edit .env with your DB and JWT secrets

# 3. Run migrations and seed
npm run migrate
npm run seed

# 4. Start development server
npm run dev
```

---

## Docker

```bash
# Copy and fill in secrets
cp .env.example .env

# Start everything (API + PostgreSQL + Redis)
docker-compose up -d

# Run migrations inside the container
docker-compose exec api node src/core/database/migrate.js
docker-compose exec api node src/core/database/seed.js
```

---

## API Reference

Base URL: `http://localhost:3000/api/v1`

### Response Format

**Success:**
```json
{
  "success": true,
  "message": "Operation completed successfully.",
  "data": {},
  "meta": { "pagination": {} }
}
```

**Error:**
```json
{
  "success": false,
  "message": "Validation failed.",
  "data": null,
  "errors": { "field": "message" }
}
```

---

### Authentication — `/api/v1/auth`

| Method | Endpoint             | Auth | Description            |
|--------|----------------------|------|------------------------|
| POST   | /register            | ✗    | Create account         |
| POST   | /login               | ✗    | Login, receive tokens  |
| POST   | /refresh-token       | ✗    | Refresh access token   |
| POST   | /logout              | ✓    | Invalidate tokens      |
| GET    | /me                  | ✓    | Current user profile   |
| POST   | /forgot-password     | ✗    | Send reset email       |
| POST   | /reset-password      | ✗    | Reset via token        |
| PUT    | /change-password     | ✓    | Change password        |

**Login Request:**
```json
{ "email": "admin@onefund.co.ke", "password": "Admin@1234" }
```
**Login Response `data`:**
```json
{
  "accessToken": "eyJ...",
  "refreshToken": "eyJ...",
  "user": { "id": "...", "name": "System Admin", "email": "...", "role": "admin" }
}
```

---

### Dashboard — `/api/v1/dashboard`

| Method | Endpoint | Auth | Permission    |
|--------|----------|------|---------------|
| GET    | /        | ✓    | reports:read  |

Returns stats + monthly revenue + orders by status + recent 5 orders in one call.

---

### Orders — `/api/v1/orders`

| Method | Endpoint   | Auth | Permission      |
|--------|------------|------|-----------------|
| GET    | /          | ✓    | orders:read     |
| GET    | /:id       | ✓    | orders:read     |
| POST   | /          | ✓    | orders:create   |
| PUT    | /:id       | ✓    | orders:update   |
| DELETE | /:id       | ✓    | orders:delete   |

**Query params (GET /):**  
`page`, `limit`, `status` (pending|processing|delivered|cancelled), `search`, `sortBy`, `sortDir`

**Create Order Request:**
```json
{
  "customerId": "uuid",
  "notes": "Handle with care",
  "items": [
    { "productName": "Widget A", "unit_price": 500, "quantity": 2 }
  ]
}
```

---

### Customers — `/api/v1/customers`

| Method | Endpoint   | Auth | Permission        |
|--------|------------|------|-------------------|
| GET    | /          | ✓    | customers:read    |
| GET    | /:id       | ✓    | customers:read    |
| POST   | /          | ✓    | customers:create  |
| PUT    | /:id       | ✓    | customers:update  |
| DELETE | /:id       | ✓    | customers:delete  |

`GET /:id` returns profile + order history + statistics in one response.

---

### Reports — `/api/v1/reports`

| Method | Endpoint              | Auth | Description                  |
|--------|-----------------------|------|------------------------------|
| GET    | /dashboard            | ✓    | Summary stats                |
| GET    | /monthly-revenue      | ✓    | Revenue per month (`?year=`) |
| GET    | /orders-analytics     | ✓    | Orders grouped by status     |
| GET    | /customer-analytics   | ✓    | Growth + top customers       |
| GET    | /export/pdf           | ✓    | Download PDF sales report    |
| GET    | /export/excel         | ✓    | Download Excel sales report  |

Export query params: `startDate` (ISO 8601), `endDate` (ISO 8601)

---

### Settings — `/api/v1/settings`

| Method | Endpoint          | Auth | Description                  |
|--------|-------------------|------|------------------------------|
| GET    | /profile          | ✓    | Get user profile             |
| PUT    | /profile          | ✓    | Update name / avatar         |
| GET    | /notifications    | ✓    | Get notification preferences |
| PUT    | /notifications    | ✓    | Update notification prefs    |
| PUT    | /theme            | ✓    | Set theme (light/dark/system)|
| PUT    | /change-password  | ✓    | Change password              |
| DELETE | /account          | ✓    | Deactivate account           |

---

## Database ERD (simplified)

```
roles ──< role_permissions >── permissions
  │
users >── role_id
  │
orders >── customer_id ──< customers
  │
order_items >── order_id
  │
order_items >── product_id ──< products

notifications >── user_id
audit_logs    >── user_id
```

---

## Authentication Flow

```
Client → POST /auth/login
       ← { accessToken (15m), refreshToken (7d), user }

Client → GET /api/v1/orders
         Authorization: Bearer <accessToken>
       ← 200 data

Token expires →
Client → POST /auth/refresh-token { refreshToken }
       ← { accessToken, refreshToken }
```

---

## RBAC Permissions

| Permission      | admin | manager | viewer |
|-----------------|-------|---------|--------|
| orders:read     | ✓     | ✓       | ✓      |
| orders:create   | ✓     | ✓       | ✗      |
| orders:update   | ✓     | ✓       | ✗      |
| orders:delete   | ✓     | ✗       | ✗      |
| customers:*     | ✓     | ✓       | read   |
| reports:read    | ✓     | ✓       | ✓      |
| settings:*      | ✓     | own     | own    |

---

## Running Tests

```bash
npm test              # all tests
npm run test:coverage # with coverage report
```

---

## CI/CD

GitHub Actions workflow at `.github/workflows/ci.yml`:
- Runs on push/PR to `main` and `develop`
- Spins up PostgreSQL + Redis services
- Runs lint → tests → coverage
- Builds Docker image on `main` merges

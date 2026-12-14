# Existing Architecture

## High-Level Architecture Diagram

```
┌─────────────────────────────────────────────────────┐
│                     Browser                             │
│   React 19 (Vite, React Router)                        │
│   AuthContext | Axios client | Pages                  │
└──────────────────────┬──────────────────────────────────┘
                       │ Authorization: Bearer JWT
                       ▼
┌─────────────────────────────────────────────────────┐
│                     Express 5 API                       │
│   Routes → Middleware (auth, validation, Multer)     │
│   Controllers → Services → Models                   │
└──────────────────────┬──────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────┐
│                     MongoDB                              │
│   users, products, servicehistories, notifications   │
└─────────────────────────────────────────────────────┘
```

## Request Flow

1. Browser sends request via Axios (api.js attaches JWT from localStorage)
2. Axios interceptor adds `Authorization: Bearer <token>`
3. Express middleware `auth` verifies JWT
4. Validation middleware (express-validator) checks request body/query
5. Multer handles file uploads for product images and invoices
6. Controllers scope queries by authenticated user ID
7. Services calculate warranty status/expiry
8. Responses returned to frontend

## Key Files

| Layer | File | Purpose |
|---|---|---|
| Entry | server/server.js | Express app setup, route mounting, DB connection |
| Models | server/models/*.js | Mongoose schemas (User, Product, ServiceHistory, Notification) |
| Routes | server/routes/*.js | Route definitions with middleware |
| Controllers | server/controllers/*.js | Request handling, DB operations |
| Middleware | server/middleware/*.js | JWT auth, validation, upload, error handling |
| Services | server/services/*.js | Warranty calculation, notification generation |
| Frontend | client/src/pages/*.jsx, client/src/components/*.jsx | React UI components |
| API client | client/src/services/api.js | Axios instance with auth header injection |

## Database Models

### User
```javascript
{
  name: String,
  email: { type: String, unique: true },
  password: String (bcrypt-hashed, select: false)
}
```

### Product
```javascript
{
  userId: ObjectId (ref: User, required),
  productName: String,
  brand: String,
  category: String (enum),
  purchaseDate: Date,
  warrantyDuration: Number,
  warrantyExpiryDate: Date (calculated),
  purchasePrice: Number,
  serialNumber: String,
  description: String,
  productImagePath: String,
  invoicePath: String
}
```

### ServiceHistory
```javascript
{
  userId: ObjectId (ref: User),
  productId: ObjectId (ref: Product),
  serviceDate: Date,
  serviceCenter: String,
  serviceDescription: String,
  serviceCost: Number
}
```

### Notification
```javascript
{
  userId: ObjectId (ref: User),
  productId: ObjectId (ref: Product),
  title: String,
  message: String,
  notificationType: String (expiring_30, expiring_7, expired),
  isRead: Boolean,
  eventKey: String (unique index)
}
```

## Database Connection Configuration

- Server reads MONGO_URI from environment (root .env or server/.env)
- connectDB() throws if MONGO_URI is not configured
- Mongoose connection logs host on connect

## Auth Middleware

JWT verification middleware at server/middleware/auth.js. All routes except POST /api/auth/register and POST /api/auth/login require a valid Bearer token.

## Sample Seed Data

Scripts available: `npm run seed:samples` in server directory creates sample product records using existing models and warranty calculation helper.

## Key Design Decisions

- Warranty status is computed on read (decorateWithWarranty) rather than stored
- Expiry = purchaseDate + warrantyDuration months
- Status rules: Expired if expiry < today; Expiring Soon if remainingDays <= 30; Active otherwise
- Notification eventKey prevents duplicate notifications for same user/product/type
- User scoping on all queries via userId filter
- Notifications are generated on-demand when GET /api/notifications is called, not by a scheduled job
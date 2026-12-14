# WarrantyVault

WarrantyVault is a full-stack MERN application for organizing purchased products, warranty dates, invoices, and service history.

## Problem statement
People lose invoice documents and forget warranty expiry dates. WarrantyVault centralizes purchase records and calculates warranty status automatically.

## Objectives
- Provide secure account registration and login.
- Track products and warranty expiry dates.
- Protect and manage invoice documents.
- Record maintenance and repair history.
- Alert users about expiring and expired warranties.

## Features
- JWT authentication and protected routes.
- Product CRUD with search, category/status filters, and sorting.
- Dynamic Active, Expiring Soon, and Expired warranty calculations.
- Invoice and product-image uploads with MIME and size validation.
- Product-specific service history CRUD.
- In-app notifications for 30-day, 7-day, and expired events.
- Profile and password management.
- Responsive React dashboard with Recharts visualizations.

## Technologies
- React 19, Vite, React Router, Axios
- Node.js, Express 5
- MongoDB, Mongoose
- bcryptjs, JSON Web Tokens
- Multer, express-validator
- Lucide React, React Hot Toast, Recharts

## Architecture
The React client calls the Express REST API. JWTs authenticate requests. Controllers query Mongoose models with authenticated `userId` ownership constraints. Files are stored under `server/uploads` and are served only through authorized API endpoints.

## Folder structure
```text
WarrantyVault/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   └── services/
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   └── uploads/
├── .env.example
└── package.json
```

## Database collections
- `users`: name, email, hashed password, timestamps.
- `products`: ownership, purchase details, calculated expiry, optional file paths.
- `servicehistories`: product and user references, service details.
- `notifications`: user and product references, event key, read state.

## API overview
### Authentication
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Profile
- `GET /api/users/profile`
- `PUT /api/users/profile`
- `PUT /api/users/change-password`

### Products
- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`
- `POST /api/products/:id/invoice`
- `GET /api/products/:id/invoice`

### Dashboard and warranties
- `GET /api/dashboard/stats`
- `GET /api/dashboard/recent-products`
- `GET /api/dashboard/expiring-products`
- `GET /api/warranties`
- `GET /api/warranties/active`
- `GET /api/warranties/expiring`
- `GET /api/warranties/expired`

### Service history
- `GET /api/products/:id/services`
- `POST /api/products/:id/services`
- `PUT /api/services/:id`
- `DELETE /api/services/:id`

### Notifications
- `GET /api/notifications`
- `PATCH /api/notifications/:id/read`
- `PATCH /api/notifications/read-all`

## Installation
1. Install Node.js LTS and MongoDB or obtain a MongoDB connection URI.
2. From the project root, run `npm run install:all`.
3. Create a root `.env` file from `.env.example` and set `MONGO_URI` and `JWT_SECRET`.
4. Optionally create `client/.env` from `client/.env.example`.

Generate a strong JWT secret with Node.js:
```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Running the application
Backend:
```powershell
cd server
npm run dev
```

Frontend in another terminal:
```powershell
cd client
npm run dev
```

Open `http://localhost:5173`. The API uses `http://localhost:5000/api` by default.

## Warranty calculation
A warranty is Expired after its expiry date has passed. It is Expiring Soon from today through 30 remaining days. Otherwise it is Active.

## Notification scheduling
Notifications are generated when authenticated notification or dashboard activity requests the notification service. Event keys prevent duplicate records for the same product and event type. This is practical on-demand generation for local development; a production deployment may add a scheduled worker.

## Testing
See `TESTING.md`. The frontend production build and backend syntax checks were executed. Full workflow tests require MongoDB plus running frontend and backend servers.

## Known limitations
- MongoDB credentials and the JWT secret must be configured locally.
- Notifications are generated on demand rather than by an email/SMS scheduler.
- Uploaded files use local disk storage; cloud object storage is not configured.
- No automated test database or seeded credentials are included.

## Future enhancements
- MongoDB scheduling worker or cron service.
- Email notification integration.
- Cloud invoice storage.
- Automated browser and API test suite.
- Image previews and thumbnail generation.

## AI Development Experience
### Code0 Activity Template
- Session date:
- Assigned task:
- Code0 prompt or instruction:
- Files changed:
- Validation performed:
- Bugs found and fixed:
- Remaining limitations:
- User approval or follow-up:

No external AI usage is claimed in this template; record actual Code0 activity here as work proceeds.

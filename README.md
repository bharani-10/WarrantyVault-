# WarrantyVault - Smart Warranty & Purchase Management System

WarrantyVault is a MERN application developed as a practical software-development assessment project. It helps users keep product purchase details, warranty dates, invoices, and service records in one account and see which warranties are active, expiring, or expired.

## Project Overview

Purchase receipts and warranty dates are easy to misplace or forget. WarrantyVault provides a single authenticated dashboard where a user can register purchases, retain an invoice file, record product servicing, and review warranty alerts. The application calculates the warranty expiry date from the purchase date and the entered duration.

## Key Features

### Implemented

- **Account registration and login:** validates submitted fields, hashes passwords with bcryptjs, and issues a JWT for authenticated API requests.
- **Product management:** create, view, edit, and delete products scoped to the signed-in user. Product fields include name, brand, category, purchase date, warranty duration, price, serial number, and description.
- **Warranty tracking:** expiry dates are calculated from purchase date and warranty duration. Status is calculated dynamically as Active, Expiring Soon (0-30 days remaining), or Expired (expiry before today). The tracker supports all three status views.
- **Product search and sorting:** search product name or brand; filter by category/status; sort by purchase date or warranty expiry.
- **Dashboard analytics:** database-backed totals, recently added products, upcoming/expired warranties, status visualization, and category distribution.
- **Invoice and product-image upload:** optional files are stored locally with generated names. Uploads are limited to 5 MB and checked against supported extensions and MIME types. Invoice downloads require authentication and product ownership. Product images can be uploaded, but the application currently has no image-view endpoint or preview.
- **Service history:** add, list, edit, and delete maintenance/repair records associated with a product and its owner.
- **In-app warranty notifications:** the notifications endpoint generates deduplicated events for expiring/expired products. Users can mark one or all as read; the navigation badge reflects unread notifications.
- **Profile and password management:** update account name/email and change a password after verifying the current password.

### Not implemented

Warranty claim management, claim workflows, maintenance reminders/scheduling, invoice OCR/data extraction, email/SMS delivery, and background notification scheduling are not implemented. They are possible future enhancements, not current features.

## Technologies Used

Versions below are the resolved package versions inspected from the lockfiles/install tree on 2026-12-14. Node.js and npm versions are the local development versions used for verification; the project does not define an `engines` range.

| Area | Technologies and versions |
|---|---|
| Frontend | React 19.3.1, React DOM 19.3.1, Vite 8.4.2, React Router DOM 7.18.7, Axios 1.22.0 |
| Frontend UI | Recharts 3.11.3, Lucide React 1.91.0, React Hot Toast 2.6.1 |
| Backend | Node.js 26.15.0 (verified runtime), Express 5.3.0 |
| Database | MongoDB (connection URI configured externally), Mongoose 9.13.4 |
| Authentication/security | bcryptjs 3.0.3, jsonwebtoken 9.0.3, cors 2.8.6 |
| Validation and files | express-validator 7.3.2, Multer 2.5.0 |
| Configuration/development | dotenv 18.0.10, npm 11.21.3 (verified runtime), @vitejs/plugin-react 6.3.1, Oxlint 1.97.0 |

The application source is JavaScript. React type-definition packages are present as development dependencies but are not used to write TypeScript source.

## Application Architecture

The React/Vite client renders the user interface and sends requests through a shared Axios client. The client stores the JWT in `localStorage`; the Axios request interceptor attaches it as a Bearer token. Express mounts REST routes, applies authentication and request validation, and delegates request handling to controllers. Controllers use Mongoose models for MongoDB operations and scope private data to the authenticated user. Warranty and notification calculations are in services. Multer writes uploads to local disk; invoice access is handled through an authenticated product route rather than public static hosting.

```mermaid
flowchart LR
  Human[User] --> React[React pages and components]
  React --> Auth[AuthContext]
  Auth --> Storage[Browser localStorage]
  React --> Axios[Axios API client]
  Storage --> Axios
  Axios -->|HTTP and Bearer JWT| Express[Express API on Node.js]
  Express --> Routes[API route modules]
  Routes --> Middleware[JWT auth and express-validator]
  Routes --> Multer[Multer upload middleware]
  Middleware --> Controllers[Request controllers]
  Multer --> Disk[server/uploads local disk]
  Controllers --> Services[Warranty and notification services]
  Controllers --> Models[Mongoose models]
  Services --> Models
  Models --> Mongo[(MongoDB)]
  Controllers -->|owner-checked invoice download| Disk
```

### Important responsibilities

- `client/src/App.jsx` defines public and protected React Router routes.
- `client/src/context/AuthContext.jsx` handles login, registration, logout, and user session state.
- `client/src/services/api.js` configures Axios, attaches the Bearer token, and clears the local session after a 401 response.
- `client/src/layouts/AppLayout.jsx` provides the authenticated navigation and unread-notification badge.
- `server/server.js` loads environment variables, configures Express/CORS/body parsing, mounts API routes, and starts the server after MongoDB connects.
- `server/routes/` defines HTTP endpoints; `server/middleware/` contains JWT authentication, request validation, Multer upload setup, and centralized error handling.
- `server/controllers/` handles requests and user-scoped database operations.
- `server/services/warrantyService.js` calculates warranty expiry/status; `server/services/notificationService.js` creates on-demand notification events.
- `server/models/` defines MongoDB documents. `server/config/db.js` connects Mongoose to the configured MongoDB URI.

## Project Folder Structure

This tree describes the application files tracked in the repository; dependency folders and generated build output are omitted. Assessment evidence lives under `evidence/` (see [Evidence and Testing](#evidence-and-testing)) and two report-generator scripts (`scripts-generate-code0-report.cjs`, `scripts-update-readme.cjs`) are kept at the repo root.

```text
WarrantyVault/
├── .env.example
├── .gitignore
├── package.json
├── README.md
├── TESTING.md
├── client/
│   ├── .env.example
│   ├── .gitignore
│   ├── .oxlintrc.json
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   └── src/
│       ├── App.css
│       ├── App.jsx
│       ├── assets/
│       │   ├── hero.png
│       │   ├── react.svg
│       │   └── vite.svg
│       ├── index.css
│       ├── main.jsx
│       ├── components/
│       │   ├── ConfirmationModal.jsx
│       │   ├── DashboardCard.jsx
│       │   ├── EmptyState.jsx
│       │   ├── LoadingSpinner.jsx
│       │   ├── PageHeader.jsx
│       │   ├── ProtectedRoute.jsx
│       │   └── WarrantyStatusBadge.jsx
│       ├── context/
│       │   └── AuthContext.jsx
│       ├── layouts/
│       │   └── AppLayout.jsx
│       ├── pages/
│       │   ├── AuthPages.jsx
│       │   ├── Dashboard.jsx
│       │   ├── ExpiringSoon.jsx
│       │   ├── NotFound.jsx
│       │   ├── Notifications.jsx
│       │   ├── ProductDetails.jsx
│       │   ├── ProductForm.jsx
│       │   ├── Products.jsx
│       │   ├── Profile.jsx
│       │   ├── ServiceHistory.jsx
│       │   └── WarrantyTracker.jsx
│       └── services/
│           └── api.js
└── server/
    ├── config/
    │   └── db.js
    ├── controllers/
    │   ├── authController.js
    │   ├── dashboardController.js
    │   ├── notificationController.js
    │   ├── productController.js
    │   ├── serviceController.js
    │   └── warrantyController.js
    ├── middleware/
    │   ├── auth.js
    │   ├── errorHandler.js
    │   ├── upload.js
    │   └── validate.js
    ├── models/
    │   ├── Notification.js
    │   ├── Product.js
    │   ├── ServiceHistory.js
    │   └── User.js
    ├── package.json
    ├── package-lock.json
    ├── routes/
    │   ├── authRoutes.js
    │   ├── dashboardRoutes.js
    │   ├── notificationRoutes.js
    │   ├── productRoutes.js
    │   ├── serviceRoutes.js
    │   ├── userRoutes.js
    │   └── warrantyRoutes.js
    ├── scripts/
    │   └── seedSampleProducts.js
    ├── server.js
    ├── services/
    │   ├── notificationService.js
    │   └── warrantyService.js
    ├── uploads/
    │   └── .gitkeep
    └── utils/
        └── asyncHandler.js
```

## Database Design

Mongoose creates and manages these collections (MongoDB collection names are pluralized by Mongoose).

| Model / collection | Fields and relationships |
|---|---|
| `User` / `users` | `name`, unique lowercase `email`, bcrypt-hashed `password`, timestamps. Password selection is disabled by default. |
| `Product` / `products` | `userId` reference to User; `productName`, `brand`, `category`, `purchaseDate`, `warrantyDuration`, `warrantyExpiryDate`, `purchasePrice`, optional `serialNumber` and `description`, `productImagePath`, `invoicePath`, timestamps. Indexed by owner and product name. |
| `ServiceHistory` / `servicehistories` | `userId` and `productId` references; `serviceDate`, `serviceCenter`, `serviceDescription`, `serviceCost`, timestamps. |
| `Notification` / `notifications` | `userId` and `productId` references; `title`, `message`, `notificationType`, `isRead`, `eventKey`, timestamps. A unique compound index on owner plus event key prevents duplicate event records for a user. |

There is no WarrantyClaim model or collection. Product deletion removes its service-history records and local file paths/files through the product controller; there is no dedicated claim or reminder relationship.

## Application Screenshots

No screenshot files are currently tracked in the repository. Add genuine captures after taking them; do not treat these labels as existing image links.

- Login and registration: screenshot not yet added.
- Dashboard and analytics: screenshot not yet added.
- Product list and filters: screenshot not yet added.
- Product details and documents: screenshot not yet added.
- Warranty tracker: screenshot not yet added.
- Service history: screenshot not yet added.
- Notifications and read state: screenshot not yet added.
- Profile: screenshot not yet added.

## Installation and Setup

### Prerequisites

- Node.js and npm. The inspected environment used Node.js 26.15.0 and npm 11.21.3; no minimum engine range is specified in `package.json`.
- MongoDB locally or a MongoDB Atlas database URI. For Atlas, allow the development machine's IP in Network Access.
- Git (to clone) and a MongoDB connection. Public repository: https://github.com/bharani-10/WarrantyVault-

### Clone and install

```powershell
git clone https://github.com/bharani-10/WarrantyVault-.git
cd WarrantyVault-
npm run install:all
```

The root `install:all` script installs the backend and frontend dependencies separately.

### Configure environment

Copy the example environment file into the project root:

```powershell
Copy-Item .env.example .env
```

Set the real MongoDB connection URI and a private random JWT secret in `.env`. Generate a secret locally with:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

The backend loads the root `.env` when it exists and otherwise falls back to `server/.env`. Never commit either real file. `client/.env` is optional and is only needed to override the default API URL. All real environment files are ignored by Git.

## Environment Variables

| Variable | Used by | Required | Default / example |
|---|---|---|---|
| `PORT` | Backend | No | `5000` |
| `MONGO_URI` | Backend | Yes | `mongodb://127.0.0.1:27017/warrantyvault` in `.env.example` |
| `JWT_SECRET` | Backend | Yes for authentication | Placeholder only in `.env.example`; replace with a private random value |
| `JWT_EXPIRES_IN` | Backend | No | `7d` |
| `CLIENT_URL` | Backend CORS | No | `http://localhost:5173` |
| `VITE_API_URL` | Frontend | No | `http://localhost:5000/api` |

Do not paste real connection strings, passwords, or JWT secrets into README files, source control, screenshots, or issue reports.

## Running the Application

Start the Express API from the project root:

```powershell
npm run dev
```

In a second terminal, start the Vite development server:

```powershell
npm run dev:client
```

Open the frontend at `http://localhost:5173`. The API defaults to `http://localhost:5000`; its health endpoint is `http://localhost:5000/api/health`. Vite uses its default port because `vite.config.js` does not override it. The API port and allowed client origin can be changed with `PORT` and `CLIENT_URL`.

Other scripts:

```powershell
npm run build       # Build the frontend from the project root
npm start           # Start the backend from the project root
```

Optional sample data script (requires the existing account configured in the seed script and a valid MongoDB connection):

```powershell
Set-Location server
npm run seed:samples
```

The seed script uses the existing Product model and warranty helper, adds no invoice/image files, and skips its deterministic sample serial numbers on reruns.

## API Documentation

Every endpoint below requires a valid `Authorization: Bearer <JWT>` header except registration, login, and the health check.

| Method | Endpoint | Purpose | Authentication |
|---|---|---|---|
| `POST` | `/api/auth/register` | Register a user | No |
| `POST` | `/api/auth/login` | Authenticate and receive a JWT | No |
| `GET` | `/api/auth/me` | Get current user profile | Yes |
| `GET` | `/api/users/profile` | Get profile | Yes |
| `PUT` | `/api/users/profile` | Update name/email | Yes |
| `PUT` | `/api/users/change-password` | Change password after checking current password | Yes |
| `GET` | `/api/products` | List owned products; accepts `search`, `category`, `status`, `sort` query parameters | Yes |
| `POST` | `/api/products` | Create a product; accepts multipart product data and optional `productImage`/`invoice` files | Yes |
| `GET` | `/api/products/:id` | Get an owned product and its service history | Yes |
| `PUT` | `/api/products/:id` | Update an owned product; accepts optional files | Yes |
| `DELETE` | `/api/products/:id` | Delete an owned product and its service records | Yes |
| `POST` | `/api/products/:id/invoice` | Upload/replace an invoice file | Yes |
| `GET` | `/api/products/:id/invoice` | Download an owned product's invoice | Yes |
| `GET` | `/api/dashboard/stats` | Get product totals, warranty totals, category distribution | Yes |
| `GET` | `/api/dashboard/recent-products` | Get up to five recent products | Yes |
| `GET` | `/api/dashboard/expiring-products` | Get products with expiring-soon or expired status | Yes |
| `GET` | `/api/warranties` | List all owned warranties | Yes |
| `GET` | `/api/warranties/active` | List active warranties | Yes |
| `GET` | `/api/warranties/expiring` | List expiring-soon warranties | Yes |
| `GET` | `/api/warranties/expired` | List expired warranties | Yes |
| `GET` | `/api/products/:id/services` | List service records for an owned product | Yes |
| `POST` | `/api/products/:id/services` | Add a service record to an owned product | Yes |
| `PUT` | `/api/services/:id` | Update an owned service record | Yes |
| `DELETE` | `/api/services/:id` | Delete an owned service record | Yes |
| `GET` | `/api/notifications` | Generate on-demand warranty notifications and list them | Yes |
| `PATCH` | `/api/notifications/:id/read` | Mark one owned notification as read | Yes |
| `PATCH` | `/api/notifications/read-all` | Mark all owned notifications as read | Yes |
| `GET` | `/api/health` | Check whether the API process is responding | No |

The product categories accepted by the server are Electronics, Home Appliances, Mobile Phones, Laptops, Furniture, Accessories, and Other. The sort parameter is passed to Mongoose; the frontend offers purchase-date and warranty-expiry sort choices.

## Validation, Authentication, and Error Handling

- Registration validates name, email, password length (at least eight characters), and password confirmation. Duplicate emails return a conflict response.
- bcryptjs hashes passwords with 12 salt rounds. The password field is excluded from normal User queries.
- JWTs expire after `JWT_EXPIRES_IN` or seven days by default. The frontend stores the JWT in `localStorage`; a 401 response clears the local session and redirects to login.
- Protected routes verify the Bearer JWT. Product, service, and notification operations include the authenticated user ID in their database queries.
- Product request validation checks required name/brand, category, ISO purchase date (not in the future), positive warranty duration, and non-negative purchase price. Service validation checks date, service center/description, and non-negative cost.
- Multer accepts PDF/JPG/JPEG/PNG with a 5 MB limit and checks extension and MIME type. Files are stored under `server/uploads`; that directory is not exposed as static public content.
- The centralized error handler formats Mongoose validation, duplicate-key, and invalid ObjectId errors. The API also returns 401 for missing/invalid/expired JWTs and 404 for missing owned records.

These are application-level controls, not a claim of a complete production security review. Tokens in localStorage, absent rate limiting, and local-disk uploads should be reconsidered for a public production deployment.

## Testing and Validation

Testing was a combination of manual checks and build/tool commands. There is no automated application test suite at present.

| Check | Type | Result |
|---|---|---|
| `npm run build` | Automated build | Completed successfully; Vite reported a large-chunk advisory (>500 kB minified). |
| `npm run lint` in `client` | Automated lint | Completed with 11 warnings (hooks/effect patterns, two unused imports, and purity warnings); treat as cleanup work, not a clean lint result. |
| `npm test` in `server` | Automated test runner | `node --test` discovered 0 tests; no automated assertions ran. |
| Backend JavaScript `node --check` | Syntax check | Checked modules parsed without syntax errors. |
| Existing account login | Manual browser check | Sign-in reached the dashboard. |
| MongoDB persistence and sample seed | Manual database/API check | Ten records inserted for the existing account, persisted values fetched, and rerun skipped all ten; existing product data remained. |
| Dashboard and warranty filters | Manual protected API check | Dashboard totals/category counts and Active/Expiring/Expired filter responses were checked against database records. |
| Product list rendering | Manual browser check | Signed-in product page displayed the ten samples plus the pre-existing product. |
| Notification read behavior | Manual browser/API check | Mark-read changed the unread badge from one to zero; the temporary verification notification was removed afterward. |
| Registration, invalid login, full UI CRUD, service CRUD, file upload authorization, profile/password changes | Not fully exercised | Pending additional test coverage. |

The supplied sample dates calculate to 6 Active, 2 Expiring Soon, and 2 Expired products on 2026-12-14 using the current application logic, rather than the requested 5/3/2. With the account's existing Active product, its dashboard reads 11 total and status counts 7/2/2.

## Deployment and Submission Links

Public repository: https://github.com/bharani-10/WarrantyVault- (branch `master`).

No deployment manifest or hosted application URL is configured yet. The application is currently documented for local development only. Add a real deployed demonstration URL here only after deploying it; do not use placeholder URLs as submission links.

## Code0 AI Development Experience

The Code0 VS Code extension was used during the Phase 7 evidence work on this project (2026-12-14). Code0 inspected the existing MERN codebase — models, routes, controllers, services, middleware, and React pages — and produced the verified evidence package under [`evidence/`](evidence/EVIDENCE-INDEX.md) plus the five activity reports below. Where functionality was missing or partial (invoice OCR extraction, warranty claims, a 15-day alert milestone, a background scheduler, expenditure analytics), that is reported honestly rather than presented as completed.

Full downloadable report: [`evidence/08-code0-activity/Code0-Development-Activity-Reports.docx`](evidence/08-code0-activity/Code0-Development-Activity-Reports.docx) (generated from the Markdown reports in the same folder).

## Specific Code0 Development Activities

| No. | Development Activity | How Code0 Helped | Independent Verification | Final Outcome |
|---|---|---|---|---|
| 1 | [AI-Assisted Invoice Data Extraction](evidence/08-code0-activity/task-1-invoice-extraction.md) — inspect invoice upload/validation/storage flow | Reviewed `productController.js` (upload/download), `upload.js` (PDF/JPG/PNG, 5 MB), `Product.invoicePath`, `ProductForm`/`ProductDetails` UI; confirmed Multer-based upload with MIME+extension checks | Syntax-checked `productController.js`/`upload.js`; traced `POST`/`GET /api/products/:id/invoice`; confirmed paths stored in MongoDB | Invoice file upload verified working; **no AI/OCR extraction exists** (manual entry only) — documented in [`evidence/02-invoice-extraction/`](evidence/02-invoice-extraction/README.md) |
| 2 | [Warranty Claim Management](evidence/08-code0-activity/task-2-warranty-claims.md) — check for any claim functionality | Searched all routes, controllers, models, `server.js` mounts, and client pages for claim code | Grep for “claim” across server/client; reviewed all 4 models (User, Product, ServiceHistory, Notification) | **Not implemented** — no claim endpoints, model, or UI; recorded as missing in [`evidence/03-warranty-claims/`](evidence/03-warranty-claims/README.md) |
| 3 | [Smart Warranty Expiry Alerts](evidence/08-code0-activity/task-3-warranty-alerts.md) — verify 30/15/7-day + expired alert coverage | Reviewed `notificationService.generateNotifications`, Notification enum/index, notification routes/controllers, scheduler presence in `server.js` | Searched for `expiring_15`/`cron`/`setInterval` (absent); verified `{userId,eventKey}` unique index anti-duplicate logic | 30-day, 7-day and expired alerts implemented **on-demand only**; 15-day milestone and scheduled job missing — see [`evidence/04-warranty-alerts/`](evidence/04-warranty-alerts/README.md) |
| 4 | [Product Maintenance and Service Reminders](evidence/08-code0-activity/task-4-maintenance.md) — verify service-history CRUD completeness | Reviewed `serviceController` CRUD, `serviceRoutes`, `ServiceHistory` model, `ServiceHistory.jsx` + `ProductDetails` UI flows | Syntax-checked `serviceController.js`; traced GET/POST/PUT/DELETE service endpoints and user-scoping | Service-record CRUD with cost + MongoDB persistence verified; no forward maintenance scheduling/reminder notifications — see [`evidence/05-maintenance/`](evidence/05-maintenance/README.md) |
| 5 | [Advanced Warranty Analytics Dashboard](evidence/08-code0-activity/task-5-analytics.md) — verify dashboard data is DB-derived, not hardcoded | Reviewed `dashboardController.stats/recentProducts/expiringProducts`, dashboard routes, and `Dashboard.jsx` Recharts wiring | Syntax-checked `dashboardController.js`; traced `Product.find({userId})` counts; cross-checked `TESTING.md` live totals (11 products: 7 Active / 2 Expiring Soon / 2 Expired) | Product/warranty/category counts verified from MongoDB; expenditure, average price and monthly trends **not implemented** — see [`evidence/06-analytics/`](evidence/06-analytics/README.md) |
## Evidence and Testing

Full traceability for the assessment is in [`evidence/EVIDENCE-INDEX.md`](evidence/EVIDENCE-INDEX.md): every requirement maps to its implementation location, API/database evidence, screenshot status, and honest test result. Screenshots are **Pending Capture** — the exact filenames and capture steps are in [`evidence/MANUAL-SCREENSHOT-CHECKLIST.md`](evidence/MANUAL-SCREENSHOT-CHECKLIST.md); nothing is fabricated.

| Feature | Status | Evidence |
|---|---|---|
| 1. Invoice extraction | File upload only — no AI/OCR extraction implemented | [`evidence/02-invoice-extraction/`](evidence/02-invoice-extraction/README.md) |
| 2. Warranty claim management | Not implemented (no routes, controllers, model, or pages) | [`evidence/03-warranty-claims/`](evidence/03-warranty-claims/README.md) |
| 3. Warranty expiry alerts | 30-day, 7-day and expired alerts, generated on demand; no 15-day milestone, no scheduler | [`evidence/04-warranty-alerts/`](evidence/04-warranty-alerts/README.md) |
| 4. Maintenance / service history | Service-record CRUD with cost and persistence; no forward reminders | [`evidence/05-maintenance/`](evidence/05-maintenance/README.md) |
| 5. Analytics dashboard | Product, warranty-status and category counts from MongoDB; no expenditure or monthly-trend metrics | [`evidence/06-analytics/`](evidence/06-analytics/README.md) |

Testing detail: [`evidence/07-testing/test-results.md`](evidence/07-testing/test-results.md) (TC-01..TC-36 with PASS/Pending/Not Implemented statuses), plus [`api-testing.md`](evidence/07-testing/api-testing.md), [`database-testing.md`](evidence/07-testing/database-testing.md), [`validation-testing.md`](evidence/07-testing/validation-testing.md), [`authorization-testing.md`](evidence/07-testing/authorization-testing.md) and [`known-issues.md`](evidence/07-testing/known-issues.md). Code0 activity reports are in [`evidence/08-code0-activity/`](evidence/08-code0-activity/task-1-invoice-extraction.md) — complete any item only from sessions you actually ran. Project analysis: [`evidence/01-project-analysis/`](evidence/01-project-analysis/project-structure.md).

## Known Limitations

- No automated integration, unit, or end-to-end test suite is included; the server test script discovers zero tests.
- The frontend linter currently reports warnings.
- Warranty notifications are generated when `GET /api/notifications` is requested; there is no scheduled worker, email, or SMS delivery.
- Uploads use local storage. Product image files can be uploaded but there is no route/UI to view them; invoices have authenticated download support.
- Warranty claims, claim management, maintenance reminders, invoice extraction, and warranty-plan renewal are not implemented.
- No UI screenshots are tracked yet (capture list: `evidence/MANUAL-SCREENSHOT-CHECKLIST.md`). The public GitHub repository exists (see Deployment and Submission Links), but there is no hosted demo URL.

## Future Enhancements

These are ideas only and are not implemented: add automated API/UI tests; add claim records and claim-state workflows; schedule maintenance and warranty reminders; add invoice OCR; add a background notification worker and optional email integration; move file storage to a cloud object store; provide authenticated product-image access; and deploy the app with a hosted demo link.

## Learning Outcomes

The implementation provides practice with React routing and shared authentication state, Axios-based REST integration, Express route/controller separation, Mongoose models and user-scoped queries, request validation, JWT authentication, file-upload handling, dynamic date/status calculations, and manual verification of database-backed features. Code0-specific learning should be described from the actual activities recorded above.

## Author

**Bharani R.** - Project developer
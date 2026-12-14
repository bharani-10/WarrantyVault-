# Project Structure Analysis

## Repository Overview

WarrantyVault is a MERN (MongoDB, Express, React, Node.js) application for managing product purchases, warranty dates, invoices, and service records.

## Directory Structure

```
WarrantyVault/
├── client/
│   ├── public/
│   └── src/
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
│       ├── services/
│       │   └── api.js
│       ├── utils/
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── dashboardController.js
│   │   ├── notificationController.js
│   │   ├── productController.js
│   │   ├── serviceController.js
│   │   └── warrantyController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── errorHandler.js
│   │   ├── upload.js
│   │   └── validate.js
│   ├── models/
│   │   ├── Notification.js
│   │   ├── Product.js
│   │   ├── ServiceHistory.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── dashboardRoutes.js
│   │   ├── notificationRoutes.js
│   │   ├── productRoutes.js
│   │   ├── serviceRoutes.js
│   │   ├── userRoutes.js
│   │   └── warrantyRoutes.js
│   ├── scripts/
│   │   └── seedSampleProducts.js
│   ├── services/
│   │   ├── notificationService.js
│   │   └── warrantyService.js
│   ├── uploads/
│   ├── utils/
│   │   └── asyncHandler.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── TESTING.md
```

## Technology Stack

### Backend
- **Node.js** with **Express 5**
- **MongoDB** with **Mongoose** ODM
- **Authentication**: JWT with bcryptjs for password hashing
- **Validation**: express-validator
- **File Upload**: Multer
- **Environment**: dotenv

### Frontend
- **React 19** with **Vite**
- **React Router** for navigation
- **Axios** for API communication
- **UI**: Lucide React icons, React Hot Toast
- **Charts**: Recharts

## Architecture

The application follows a client-server architecture:

```
Browser (React) → Axios (with JWT) → Express API → Mongoose → MongoDB
```

### Key Components

1. **Authentication Layer**: JWT-based auth middleware protects all routes except registration and login
2. **Product Management**: Full CRUD with file upload (product images, invoices)
3. **Warranty Tracking**: Automatic calculation of warranty expiry and status
4. **Notifications**: On-demand generation of warranty expiry alerts
5. **Service History**: Maintenance and repair records per product
6. **Dashboard Analytics**: Statistics, charts, and recent activity

## Data Models

### User
- name, email (unique), password (bcrypt-hashed)
- Timestamps

### Product
- userId (ref: User)
- productName, brand, category
- purchaseDate, warrantyDuration, warrantyExpiryDate (calculated)
- purchasePrice, serialNumber, description
- productImagePath, invoicePath
- Timestamps

### ServiceHistory
- userId (ref: User)
- productId (ref: Product)
- serviceDate, serviceCenter, serviceDescription, serviceCost
- Timestamps

### Notification
- userId (ref: User)
- productId (ref: Product)
- title, message, notificationType (expiring_30, expiring_7, expired)
- isRead, eventKey (unique per user per product per type)
- Timestamps

## API Endpoints

| Area | Routes |
|---|---|
| Authentication | POST /api/auth/register, POST /api/auth/login, GET /api/auth/me |
| Profile | GET /api/users/profile, PUT /api/users/profile, PUT /api/users/change-password |
| Products | GET/POST /api/products, GET/PUT/DELETE /api/products/:id |
| Product Invoices | POST/GET /api/products/:id/invoice |
| Dashboard | GET /api/dashboard/stats, /recent-products, /expiring-products |
| Warranties | GET /api/warranties, /active, /expiring, /expired |
| Service History | GET/POST /api/products/:id/services, PUT/DELETE /api/services/:id |
| Notifications | GET /api/notifications, PATCH /api/notifications/:id/read, PATCH /api/notifications/read-all |
| Health | GET /api/health |

## Current Implementation Status

Based on code review:

1. **✅ User Authentication** - Registration, login, JWT, profile management
2. **✅ Product CRUD** - Create, read, update, delete with file uploads
3. **✅ Warranty Calculation** - Automatic expiry calculation and status determination
4. **✅ Dashboard Analytics** - Stats, charts, recent products, expiring products
5. **✅ Service History** - Full CRUD for maintenance records
6. **✅ Notifications** - On-demand generation with duplicate prevention
7. **❌ Invoice AI Extraction** - File upload exists but no AI extraction implemented
8. **❌ Warranty Claim Management** - Not implemented (no claim routes/controllers)
9. **⚠️ Scheduled Notifications** - On-demand only, no background scheduler
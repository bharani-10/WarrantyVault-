# Authorization Testing Documentation

## Authentication Mechanism

- JWT-based authentication
- Token issued on register/login (expires in 7 days by default, configurable via JWT_EXPIRES_IN)
- Token sent in Authorization header: `Bearer <token>`
- Auth middleware (server/middleware/auth.js) verifies token on protected routes

## Protected Routes

All routes require authentication except:
- POST /api/auth/register
- POST /api/auth/login
- GET /api/health

## Authorization Test Cases

### Test A-01: Unauthenticated API access
- **Request:** GET /api/products without Authorization header
- **Expected:** 401 Unauthorized
- **Status:** Pending Capture

### Test A-02: Expired/invalid JWT
- **Request:** GET /api/products with invalid/expired token
- **Expected:** 401 Unauthorized, token removed from localStorage by frontend interceptor
- **Status:** Pending Capture

### Test A-03: Cross-user product access
- **Setup:** User A creates product; User B attempts GET /api/products/:idA
- **Expected:** 404 "Product not found" (user-scoped query returns nothing)
- **Status:** Pending Capture

### Test A-04: Cross-user product modification
- **Setup:** User B attempts PUT /api/products/:idA
- **Expected:** 404 "Product not found"
- **Status:** Pending Capture

### Test A-05: Cross-user product deletion
- **Setup:** User B attempts DELETE /api/products/:idA
- **Expected:** 404 "Product not found"
- **Status:** Pending Capture

### Test A-06: Cross-user invoice download
- **Setup:** User B attempts GET /api/products/:idA/invoice
- **Expected:** 404 "Invoice not found"
- **Status:** Pending Capture

### Test A-07: Cross-user service record access
- **Setup:** User B attempts GET /api/products/:idA/services
- **Expected:** 404 "Product not found"
- **Status:** Pending Capture

### Test A-08: Cross-user notification access
- **Setup:** User B attempts PATCH /api/notifications/:idA/read
- **Expected:** 404 "Notification not found" (query scoped by userId)
- **Status:** Pending Capture

### Test A-09: Invoice download requires auth
- **Request:** GET /api/products/:id/invoice without token
- **Expected:** 401 Unauthorized
- **Status:** Pending Capture

### Test A-10: Invalid login credentials
- **Request:** POST /api/auth/login with wrong password
- **Expected:** 401 "Invalid email or password"
- **Status:** Pending Capture

## User Scoping Implementation

All controllers scope database queries by the authenticated user's ID:

```javascript
// Example from productController.js
const findOwnedProduct = (id, userId) => Product.findOne({ _id: id, userId });

// List products
Product.find({ userId: req.user.id })

// Services
ServiceHistory.find({ productId: req.params.id, userId: req.user.id })

// Notifications
Notification.find({ userId: req.user.id })
```

This means cross-user access returns "not found" rather than revealing another user's data exists.

## Notes
- Invoice files stored in server/uploads/ are NOT mounted as public static files
- Invoice downloads go through authenticated endpoint with ownership check
- Frontend Axios interceptor removes token on 401 and redirects to /login
- No role-based access control (admin/user roles) — all authenticated users have equal access to their own data
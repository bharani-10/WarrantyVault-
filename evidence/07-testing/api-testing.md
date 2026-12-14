# API Testing Documentation

## Endpoint Reference

### Authentication Endpoints

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| POST | /api/auth/register | No | Register new account |
| POST | /api/auth/login | No | Login, returns JWT |
| GET | /api/auth/me | Yes | Get current user profile |

**Register Request:**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "SecurePassword123",
  "confirmPassword": "SecurePassword123"
}
```

**Register Success (201):**
```json
{
  "success": true,
  "token": "<JWT_TOKEN>",
  "user": {
    "id": "660f8a1b2c3d4e5f67890123",
    "name": "Jane Doe",
    "email": "jane@example.com"
  }
}
```

### Product Endpoints

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| GET | /api/products | Yes | List products with search/filter/sort |
| GET | /api/products/:id | Yes | Get single product |
| POST | /api/products | Yes | Create product (multipart/form-data) |
| PUT | /api/products/:id | Yes | Update product |
| DELETE | /api/products/:id | Yes | Delete product |

**Create Product Request (multipart/form-data):**
- productName: string (required)
- brand: string (required)
- category: enum (required) - Electronics, Home Appliances, Mobile Phones, Laptops, Furniture, Accessories, Other
- purchaseDate: ISO8601 date (required, not future)
- warrantyDuration: number (required, months, min 1)
- purchasePrice: number (required, min 0)
- serialNumber: string (optional)
- description: string (optional, max 2000 chars)
- productImage: file (optional, JPG/PNG max 5MB)
- invoice: file (optional, PDF/JPG/PNG max 5MB)

**Create Product Success (201):**
```json
{
  "success": true,
  "product": {
    "_id": "661a1b2c3d4e5f67890123",
    "userId": "660f8a1b2c3d4e5f67890123",
    "productName": "Samsung Galaxy S24",
    "brand": "Samsung",
    "category": "Mobile Phones",
    "purchaseDate": "2024-03-01T00:00:00.000Z",
    "warrantyDuration": 12,
    "warrantyExpiryDate": "2025-03-01T00:00:00.000Z",
    "purchasePrice": 799.99,
    "serialNumber": "SN123456",
    "description": "Smartphone",
    "status": "Active",
    "remainingDays": 365
  }
}
```

### Invoice Endpoints

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| POST | /api/products/:id/invoice | Yes | Upload/replace invoice |
| GET | /api/products/:id/invoice | Yes | Download invoice |

**Upload Invoice Request:**
- Content-Type: multipart/form-data
- Field: invoice (file, PDF/JPG/JPEG/PNG, max 5MB)

**Upload Success (200):**
```json
{
  "success": true,
  "message": "Invoice uploaded successfully",
  "invoicePath": "/path/to/uploads/abc123.pdf"
}
```

**Unsupported File Type Error (400):**
```json
{
  "success": false,
  "message": "Only PDF, JPG, JPEG and PNG files are allowed"
}
```

### Dashboard Endpoints

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| GET | /api/dashboard/stats | Yes | Product counts and category distribution |
| GET | /api/dashboard/recent-products | Yes | Last 5 products |
| GET | /api/dashboard/expiring-products | Yes | Products expiring soon |

**Stats Response (200):**
```json
{
  "success": true,
  "stats": {
    "totalProducts": 10,
    "activeWarranties": 6,
    "expiringSoon": 2,
    "expiredWarranties": 2
  },
  "categoryDistribution": {
    "Mobile Phones": 2,
    "Electronics": 3,
    "Home Appliances": 2,
    "Laptops": 3
  }
}
```

### Notification Endpoints

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| GET | /api/notifications | Yes | List notifications (generates on-demand) |
| PATCH | /api/notifications/:id/read | Yes | Mark notification as read |
| PATCH | /api/notifications/read-all | Yes | Mark all as read |

**Notifications Response (200):**
```json
{
  "success": true,
  "notifications": [
    {
      "_id": "662b2c3d4e5f67890123",
      "userId": "660f8a1b2c3d4e5f67890123",
      "productId": {
        "_id": "661a1b2c3d4e5f67890123",
        "productName": "Samsung Galaxy S24"
      },
      "title": "Warranty expires soon",
      "message": "Samsung Galaxy S24 expires in 20 days.",
      "notificationType": "expiring_30",
      "isRead": false,
      "createdAt": "2025-02-09T10:00:00.000Z"
    }
  ]
}
```

### Service History Endpoints

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| GET | /api/products/:id/services | Yes | List services for product |
| POST | /api/products/:id/services | Yes | Add service record |
| PUT | /api/services/:id | Yes | Update service record |
| DELETE | /api/services/:id | Yes | Delete service record |

**Service Create Request:**
```json
{
  "serviceDate": "2025-01-15",
  "serviceCenter": "Authorized Service Center",
  "serviceDescription": "Screen replacement",
  "serviceCost": 150.00
}
```

### Warranty Endpoints

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| GET | /api/warranties | Yes | All warranties |
| GET | /api/warranties/active | Yes | Active warranties |
| GET | /api/warranties/expiring | Yes | Expiring soon warranties |
| GET | /api/warranties/expired | Yes | Expired warranties |

## Authentication

All endpoints except POST /api/auth/register and POST /api/auth/login require:
```
Authorization: Bearer <JWT_TOKEN>
```

**Unauthorized Response (401):**
```json
{
  "success": false,
  "message": "Authentication required"
}
```

## Testing Notes
- No automated test suite present
- Manual testing via browser and API client required
- All examples are illustrative based on code review
- Actual captures require running application with MongoDB connection
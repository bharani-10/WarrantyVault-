# Database Testing Documentation

## MongoDB Collections

| Collection | Model File | Documents |
|---|---|---|
| users | server/models/User.js | name, email (unique), password (bcrypt hash) |
| products | server/models/Product.js | productName, brand, category, purchaseDate, warrantyDuration, warrantyExpiryDate, purchasePrice, serialNumber, description, productImagePath, invoicePath |
| servicehistories | server/models/ServiceHistory.js | serviceDate, serviceCenter, serviceDescription, serviceCost |
| notifications | server/models/Notification.js | title, message, notificationType, isRead, eventKey |

## Indexes

### Product
- Compound index: { userId: 1, productName: 1 }

### Notification
- Compound unique index: { userId: 1, eventKey: 1 } — prevents duplicate notifications

### User
- Unique index on email

## Sample Document Examples (Based on Model Schemas)

### User Document
```json
{
  "_id": "660f8a1b2c3d4e5f67890123",
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "$2a$12$...", // bcrypt hash, not selected by default
  "createdAt": "2025-01-15T10:30:00.000Z",
  "updatedAt": "2025-01-15T10:30:00.000Z",
  "__v": 0
}
```

### Product Document
```json
{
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
  "description": "Smartphone with AMOLED display",
  "productImagePath": "",
  "invoicePath": "/app/server/uploads/abc123def456.pdf",
  "createdAt": "2024-03-01T11:00:00.000Z",
  "updatedAt": "2024-03-01T11:00:00.000Z",
  "__v": 0
}
```

### ServiceHistory Document
```json
{
  "_id": "663c3d4e5f67890123456789",
  "userId": "660f8a1b2c3d4e5f67890123",
  "productId": "661a1b2c3d4e5f67890123",
  "serviceDate": "2025-01-15T00:00:00.000Z",
  "serviceCenter": "Authorized Samsung Service Center",
  "serviceDescription": "Battery replacement under warranty",
  "serviceCost": 0,
  "createdAt": "2025-01-15T14:00:00.000Z",
  "updatedAt": "2025-01-15T14:00:00.000Z",
  "__v": 0
}
```

### Notification Document
```json
{
  "_id": "662b2c3d4e5f67890123",
  "userId": "660f8a1b2c3d4e5f67890123",
  "productId": "661a1b2c3d4e5f67890123",
  "title": "Warranty expires soon",
  "message": "Samsung Galaxy S24 expires in 20 days.",
  "notificationType": "expiring_30",
  "isRead": false,
  "eventKey": "661a1b2c3d4e5f67890123:expiring_30",
  "createdAt": "2025-02-09T10:00:00.000Z",
  "updatedAt": "2025-02-09T10:00:00.000Z",
  "__v": 0
}
```

## Database Verification Steps

### Product Persistence Test
1. Create product through UI or API
2. Query MongoDB: `db.products.find({ userId: ObjectId("...") })`
3. Verify warrantyExpiryDate is calculated correctly
4. Verify invoicePath stored after invoice upload
5. Update product and re-query to confirm changes persisted
6. Delete product and verify document removed

### Service History Test
1. Add service record for a product
2. Query MongoDB: `db.servicehistories.find({ productId: ObjectId("...") })`
3. Verify serviceDate, serviceCenter, serviceCost saved correctly
4. Update record and verify change
5. Delete record and verify removal

### Notification Test
1. Create product with expiry in 20 days
2. Call GET /api/notifications (triggers on-demand generation)
3. Query MongoDB: `db.notifications.find({ userId: ObjectId("...") })`
4. Verify expiring_30 notification exists with correct eventKey
5. Call GET /api/notifications again
6. Verify no duplicate (eventKey unique index prevents)
7. Mark notification as read via PATCH /api/notifications/:id/read
8. Verify isRead: true in database

## Notes
- All queries scoped by userId — cross-user access prevented at application layer
- Warranty status computed on read via decorateWithWarranty() in warrantyService.js
- No Claim collection exists (Feature 2 not implemented)
- Database screenshots require MongoDB Compass — not available in this environment
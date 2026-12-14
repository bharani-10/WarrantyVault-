# Maintenance API Evidence

All endpoints require Bearer JWT and ownership checks.

## GET /api/products/:id/services
Returns the product's service records sorted by serviceDate descending. 404 if product not owned/found.

## POST /api/products/:id/services (201)
Validation (serviceRoutes.js): serviceDate isISO8601; serviceCenter required; serviceDescription required; serviceCost >= 0.
```json
{
  "success": true,
  "service": {
    "_id": "...",
    "userId": "...",
    "productId": "...",
    "serviceDate": "...",
    "serviceCenter": "...",
    "serviceDescription": "...",
    "serviceCost": 0,
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

## PUT /api/services/:id
Same validation; scoped to caller; 404 if not found.

## DELETE /api/services/:id
```json
{ "success": true, "message": "Service record deleted successfully" }
```

## Note
Records document completed services (frontend caps serviceDate at today). There are no maintenance reminder notifications — the notification system covers warranty expiry only.

## Capture Instructions
Exercise each endpoint via the ServiceHistory page or Thunder Client; save sanitized actual responses in this folder.
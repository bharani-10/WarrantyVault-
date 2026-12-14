# Analytics API Evidence

All endpoints require Bearer JWT.

## GET /api/dashboard/stats
Computed in dashboardController.stats from Product.find({ userId }):
```json
{
  "success": true,
  "stats": {
    "totalProducts": 0,
    "activeWarranties": 0,
    "expiringSoon": 0,
    "expiredWarranties": 0
  },
  "categoryDistribution": {}
}
```
Status is derived per product by warrantyService.decorateWithWarranty (Expired / Expiring Soon ≤30 days / Active). categoryDistribution counts products per category.

## GET /api/dashboard/recent-products
Last 5 products by createdAt, decorated with status/remainingDays.

## GET /api/dashboard/expiring-products
Products sorted by warrantyExpiryDate; returns only Expiring Soon or Expired.

## NOT implemented in the API
- Total purchase expenditure (no purchasePrice sum)
- Average purchase price
- Total service expenditure
- Monthly spending trends

Do not fabricate these values. If needed for evidence, compute sums independently from MongoDB queries and label them as manual verification, not API output.

## Prior executed check (TESTING.md, 2026 session)
Dashboard API returned DB-derived totals verified at the time: 11 total (7 Active, 2 Expiring Soon, 2 Expired) for the existing account including seeded samples. Re-verify against current DB state during capture — counts shift as dates pass.

## Independent Verification Procedure
1. GET /api/dashboard/stats; record values.
2. In MongoDB: count products for the user; group by category; classify by expiry vs today.
3. Compare; save both in database-verification/.
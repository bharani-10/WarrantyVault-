# Manual Screenshot Checklist

Screenshots cannot be captured automatically in this environment (no browser automation or running app here). Below is the exact capture list with filenames matching the requested structure. Capture each from the running application (server on :5000, client on :5173), then save into the noted paths. Do not use mockups.

## 01-project-analysis/
- [ ] project-structure.png — VS Code explorer showing repo tree, or `tree`-style capture
- [ ] existing-architecture.png — architecture diagram (can be exported from README mermaid) / whiteboard photo
- [ ] database-models.png — MongoDB Compass showing collections users/products/servicehistories/notifications

## 02-invoice-extraction/
- [ ] invoice-upload.png — ProductForm (Add product) with invoice file selected, or ProductDetails upload box
- [ ] extraction-result.png — NOT APPLICABLE: no extraction exists. Instead capture ProductDetails after save showing stored invoice + Download button, and note manual entry.
- [ ] editable-product-form.png — ProductForm filled with values before saving

## 03-warranty-claims/
- All claim screenshots: NOT AVAILABLE — feature not implemented. Do not fabricate.

## 04-warranty-alerts/
- [ ] 30-day-alert.png — /notifications with an "expiring_30" notification visible
- [ ] 15-day-alert.png — NOT AVAILABLE — expiring_15 type not implemented
- [ ] 7-day-alert.png — /notifications with an "expiring_7" notification visible
- [ ] expired-alert.png — /notifications with an "expired" notification visible
- [ ] duplicate-prevention.png — /notifications after refresh, count unchanged (pair with MongoDB query showing one doc per eventKey)

## 05-maintenance/
- [ ] maintenance-scheduling.png — /services add-record form filled (note: records completed services; date capped at today)
- [ ] upcoming-maintenance.png — service records list for a product
- [ ] overdue-maintenance.png — older service records in list (no overdue flag exists; describe as history)
- [ ] completed-service.png — ProductDetails service table with cost

## 06-analytics/
- [ ] analytics-dashboard.png — /dashboard full page (stat cards + both charts)
- [ ] purchase-expenditure.png — NOT AVAILABLE via API — capture manual MongoDB sum screenshot instead if computed independently, labelled as manual calculation
- [ ] category-distribution.png — dashboard category BarChart (crop acceptable if full page captured too)
- [ ] warranty-distribution.png — dashboard status PieChart
- [ ] service-expenses.png — NOT AVAILABLE via analytics API — capture /services list with costs, labelled per-record
- [ ] monthly-spending.png — NOT AVAILABLE — no such chart/endpoint

## MongoDB Verification Screenshots (Compass)
Save under each feature's database-verification/:
- [ ] 02: product document with invoicePath after upload capture
- [ ] 04: notifications collection filtered by userId; duplicate call shows no new docs
- [ ] 05: servicehistories documents for a productId
- [ ] 06: products query results used for independent totals
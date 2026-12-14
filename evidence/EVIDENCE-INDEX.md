# Evidence Index — WarrantyVault

Honest traceability: every row references implementation locations verified in the working tree. Screenshots are **Pending Capture** (see MANUAL-SCREENSHOT-CHECKLIST.md) — none are fabricated. Test statuses reflect only what was executed (TESTING.md prior session + this session's code verification).

| Feature | Requirement | Implementation Location | API Evidence | Database Evidence | Screenshot Evidence | Test Result |
|---|---|---|---|---|---|---|
| 1. Invoice Extraction | PDF/image invoice upload | server/middleware/upload.js; productController.uploadInvoice; Product.invoicePath | evidence/02-invoice-extraction/api-response/upload-request.md | evidence/02-invoice-extraction/database-verification/ (example doc; capture real in Compass) | Pending Capture | PASS (per TESTING.md upload was not exercised — mark Pending Capture; see test-results.md TC-06/07) |
| 1. Invoice Extraction | AI/OCR extraction of name/brand/date/price/invoice no. | **Not implemented** — no extraction service, no invoiceNumber field | None | None | Not Available | NOT IMPLEMENTED |
| 1. Invoice Extraction | Edit extracted info before saving | Equivalent: manual entry in client/src/pages/ProductForm.jsx | POST /api/products (documented in api-testing.md) | products collection | Pending Capture | Partial (manual entry only) |
| 1. Invoice Extraction | Unsupported file validation | upload.js fileFilter (pdf/jpg/jpeg/png, 5MB) | upload-error-unsupported.json | N/A | Pending Capture | Pending Capture |
| 2. Warranty Claims | Claim creation, documents, claim number, status history | **Not implemented** — no routes/controllers/model/pages | None | None | Not Available | NOT IMPLEMENTED (TC-12..15) |
| 3. Warranty Alerts | 30-day reminder | notificationService.generateNotifications; Notification expiring_30 | evidence/04-warranty-alerts/api-response/notifications-api.md | notifications collection (query instructions) | Pending Capture | Partial — on-demand only (TC-16) |
| 3. Warranty Alerts | 15-day reminder | **Not implemented** — no expiring_15 in Notification.js/service | None | None | Not Available | NOT IMPLEMENTED (TC-17) |
| 3. Warranty Alerts | 7-day reminder | expiring_7 in notificationService | notifications-api.md | notifications collection | Pending Capture | Partial — on-demand only (TC-18) |
| 3. Warranty Alerts | Expired notification | expired type | notifications-api.md | notifications collection | Pending Capture | Partial — on-demand only (TC-19) |
| 3. Warranty Alerts | Duplicate prevention | unique index {userId,eventKey} + upsert/$setOnInsert | notifications-api.md | Verify single doc per eventKey in Compass | Pending Capture | Implemented in code; live re-check Pending (TC-20) |
| 3. Warranty Alerts | Mark-as-read | notificationController.markRead/markAllRead; Notifications.jsx | notifications-api.md | isRead field | Pending Capture | PASS per TESTING.md (badge 1→0); re-verify Pending |
| 3. Warranty Alerts | Scheduled job execution | **Not implemented** — generation triggered by GET /api/notifications; no cron/scheduler in server.js | None | None | Not Available | BLOCKED (TC-22) |
| 4. Maintenance | Record creation/edit/delete, cost, persistence | serviceController.js; serviceRoutes.js; ServiceHistory.js | evidence/05-maintenance/api-response/services-api.md | servicehistories collection | Pending Capture | Implemented; live capture Pending (TC-23..28) |
| 4. Maintenance | Upcoming/overdue display + reminders | Partial: history listed newest-first; **no reminder notifications, no scheduler** | services-api.md | servicehistories | Pending Capture | Partial (TC-24/25/26) |
| 4. Maintenance | Invalid date validation | express-validator isISO8601; frontend max=today | services-api.md | N/A | Pending Capture | Pending Capture (TC-27) |
| 5. Analytics | Product count; warranty distribution; category distribution | dashboardController.stats; Dashboard.jsx charts | evidence/06-analytics/api-response/dashboard-api.md | products aggregation (manual count) | Pending Capture | PASS per TESTING.md live check (11 = 7/2/2, categories verified); re-verify Pending (TC-29..32) |
| 5. Analytics | Total purchase expenditure; avg price; service expenditure; monthly trends | **Not implemented** in dashboardController/routes | None (compute manually from DB if needed) | products.purchasePrice; servicehistories.serviceCost | Not Available (manual calc labelled as such) | NOT IMPLEMENTED (33/34/36 partial) |
| 5. Analytics | Empty-dataset handling | EmptyState components; zero-count stats | dashboard-api.md | Empty products result | Pending Capture | Implemented in code (TC-35) |

Legend: PASS = executed successfully. Partial = implemented but with scope limits. Pending Capture = must be run/captured from live app. Not Implemented/Not Available = feature absent. Blocked = dependency missing (scheduler).

## Completion Audit

| Feature | Implementation | Functional Test | API Proof | MongoDB Proof | UI Screenshot | Code0 Proof |
|---|---|---|---|---|---|---|
| 1. Invoice Extraction | Partial | Partial | Partial | Partial | Pending | Partial |
| 2. Warranty Claims | Pending | Pending | Pending | Pending | Pending | Partial |
| 3. Warranty Alerts | Partial | Partial | Partial | Partial | Pending | Partial |
| 4. Maintenance | Verified | Partial | Partial | Partial | Pending | Partial |
| 5. Analytics | Partial | Partial | Partial | Partial | Pending | Partial |

Labels used: Verified / Partial / Pending / Blocked only. Nothing above is marked Verified overall because live screenshots and fresh runs are still outstanding — code-level verification is real, but presentation evidence must come from your running instance.

## Related Files
- evidence/07-testing/test-results.md — TC-01..TC-36 with honest statuses
- evidence/07-testing/api-testing.md, database-testing.md, validation-testing.md, authorization-testing.md, known-issues.md
- evidence/08-code0-activity/task-1..5-*.md — activity reports (fill in anything only you can attest)
- evidence/MANUAL-SCREENSHOT-CHECKLIST.md — every .png still to capture, with exact filenames
- TESTING.md (repo root) — prior executed checks
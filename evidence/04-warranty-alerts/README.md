# Feature 3: Smart Warranty Expiry Alerts

## Requirement Summary

1. A 30-day reminder
2. A 15-day reminder
3. A 7-day reminder
4. An expired warranty notification
5. Duplicate notification prevention
6. Correct user association
7. Notifications saved in MongoDB
8. Mark-as-read functionality
9. Scheduled job execution

## Implementation Analysis

### How It Works

Notifications are generated **on-demand** by `generateNotifications(userId)` in `server/services/notificationService.js`. This function is called from `GET /api/notifications` (notificationController.js). There is no background scheduler.

**Logic per product:**
- Status Expired → `notificationType: 'expired'`
- remainingDays <= 7 → `notificationType: 'expiring_7'`
- remainingDays <= 30 → `notificationType: 'expiring_30'`
- remainingDays > 30 → no notification

**There is no 15-day branch.** The Notification schema enum is `['expiring_30', 'expiring_7', 'expired']` — no `'expiring_15'`.

**Duplicate prevention:** `eventKey = ${product._id}:${notificationType}` with a unique compound index `{ userId, eventKey }`. Uses `updateOne` with `$setOnInsert` and `upsert: true` — repeat calls do not create duplicates.

### Requirement Status

| Requirement | Status | Notes |
|---|---|---|
| 30-day reminder | ✅ Implemented | `expiring_30` type; created when remainingDays ≤ 30 |
| 15-day reminder | ❌ Not Implemented | No `expiring_15` type in schema or service |
| 7-day reminder | ✅ Implemented | `expiring_7` type; created when remainingDays ≤ 7 |
| Expired notification | ✅ Implemented | `expired` type |
| Duplicate prevention | ✅ Implemented | Unique `{ userId, eventKey }` index + upsert |
| Correct user association | ✅ Implemented | userId set from authenticated user; queries scoped by userId |
| Notifications in MongoDB | ✅ Implemented | Notification collection |
| Mark-as-read | ✅ Implemented | PATCH /:id/read and /read-all |
| Scheduled job execution | ❌ Not Implemented | On-demand generation only; no cron/setInterval |

## Test Date Methodology

To test each milestone, create products with purchase dates calculated so that warrantyExpiryDate falls at the desired offset from today:

| Milestone | remainingDays target | How to set up |
|---|---|---|
| 30-day | 25–30 | purchaseDate = today − (warrantyMonths×~30) + 28 days, or set expiry directly via test data |
| 15-day | N/A | Cannot test — type does not exist |
| 7-day | 3–7 | purchaseDate such that expiry is within a week |
| Expired | < 0 | purchaseDate far in the past with short warranty |

Record for each test: test date, product warrantyExpiryDate, computed remainingDays, notificationType created.

**Do not misrepresent on-demand generation as scheduled execution.** When demonstrating, state: "Notifications are generated when the notifications page is loaded."

## Evidence

### API Evidence
See `api-response/` folder for endpoint documentation.

### Database Evidence
See `database-verification/` folder.

### Screenshot Evidence
**Pending Capture.** Capture from running app:
- [ ] `30-day-alert.png` — Notifications page showing "Warranty expires soon" for a product expiring within 30 days
- [ ] `15-day-alert.png` — Cannot capture; type not implemented. Mark as Not Available.
- [ ] `7-day-alert.png` — Notifications page showing "Warranty expires within 7 days"
- [ ] `expired-alert.png` — Notifications page showing "Warranty expired"
- [ ] `duplicate-prevention.png` — Refresh notifications page twice; show count unchanged (compare MongoDB query results)

## Honest Assessment

3 of 4 milestones implemented (30-day, 7-day, expired). The 15-day milestone and scheduled execution are missing. Describe the system accurately as "on-demand notification generation" during evaluation.
# Known Issues

## Critical

### Issue 1: Warranty Claim Management Not Implemented (Feature 2)
- **Severity:** High
- **Description:** No claim routes, controllers, models, or frontend pages exist. Feature 2 requirements cannot be demonstrated.
- **Impact:** Cannot show claim creation, claim numbers, status tracking, or claim history.
- **Status:** Not Implemented — requires building the entire feature from scratch

### Issue 2: AI Invoice Extraction Not Implemented (Feature 1)
- **Severity:** Medium
- **Description:** Invoice file upload works (PDF/JPG/PNG stored to disk, path saved in MongoDB), but no text extraction (OCR/AI) parses product name, brand, price, date, or invoice number from the document.
- **Impact:** Users must manually type all product details. Cannot claim "AI-assisted extraction" — implementation is file storage only.
- **Status:** Partially Implemented — upload exists, extraction does not

## Medium

### Issue 3: Missing 15-Day Notification Milestone (Feature 3)
- **Severity:** Medium
- **Description:** Notification model enum contains 'expiring_30', 'expiring_7', and 'expired' but NOT 'expiring_15'. The requested 15-day reminder cannot be demonstrated.
- **Impact:** Feature 3 incomplete against spec — 3 of 4 milestones covered.
- **Status:** Requires adding 'expiring_15' to Notification schema and notificationService logic

### Issue 4: No Scheduled Notification Job (Feature 3)
- **Severity:** Medium
- **Description:** Notifications are generated on-demand when GET /api/notifications is called (user visits the page). No cron job, setInterval, or background scheduler exists. server.js has no scheduler.
- **Impact:** Alerts only appear when the user opens the notifications page; no proactive delivery. Cannot claim "scheduled job execution" as evidence.
- **Status:** Requires implementing a background scheduler

### Issue 5: Analytics Missing Expenditure Metrics (Feature 5)
- **Severity:** Medium
- **Description:** /api/dashboard/stats returns counts (totalProducts, activeWarranties, expiringSoon, expiredWarranties) and categoryDistribution, but does NOT return total purchase expenditure, average purchase price, total service expenditure, or monthly spending trends.
- **Impact:** 4 of the requested analytics metrics cannot be shown from the current API.
- **Status:** Requires extending dashboardController stats() method

## Low

### Issue 6: No Automated Test Suite
- **Severity:** Low
- **Description:** No unit tests, integration tests, or end-to-end tests exist in the repository. package.json test script runs `node --test` but no test files are present.
- **Impact:** All verification is manual.
- **Status:** Tests must be run manually with a live MongoDB connection

### Issue 7: Local File Storage
- **Severity:** Low
- **Description:** Invoice and product image files stored on local disk (server/uploads/). Not suitable for multi-instance deployments.
- **Impact:** Minor for assessment purposes. Authentication and ownership checks are in place.
- **Status:** Accepted limitation for MVP

### Issue 8: No Email/SMS Delivery
- **Severity:** Low
- **Description:** Notifications are in-app only. No email or SMS service integrated.
- **Impact:** Users must visit the app to see alerts.
- **Status:** Accepted limitation — app itself states "No email or SMS service is integrated"
# WarrantyVault Testing Report

## Test Environment
- **Test Location:** Local development environment
- **Operating System:** Windows (D:/USER DATA 22.09.2025/Downloads/WarrantyVault)
- **Node.js Version:** v26.15.0
- **npm Version:** 11.21.3
- **Database:** MongoDB (configured via MONGO_URI environment variable)
- **Test Date:** 2026-12-14
- **Test Framework:** Manual testing using browser and API client (no automated test suite present)
- **Commands Executed:**
  - `npm run dev` (starts Express server on port 5000)
  - `npm run dev:client` (starts Vite dev server on port 5173)
  - `node --check server/*.js server/**/*.js` (JavaScript syntax check - referenced in TESTING.md as passed)
  - `npm run build --prefix client` (frontend production build - referenced in TESTING.md as passed)

## Test Results

| Test ID | Feature | Test Scenario | Expected Result | Actual Result | Status | Evidence |
|---|---|---|---|---|---|---|
| TC-01 | Authentication | Register new account | Account created with hashed password, JWT token returned | Not yet executed | Pending Capture | - |
| TC-02 | Authentication | Login with valid credentials | JWT token returned, dashboard accessible | Not yet executed | Pending Capture | - |
| TC-03 | Authentication | Login with invalid password | 401 error, "Invalid email or password" | Not yet executed | Pending Capture | - |
| TC-04 | Authentication | Access protected API without token | 401 Unauthorized | Not yet executed | Pending Capture | - |
| TC-05 | Authentication | Duplicate email registration | 409 Conflict, "Email is already registered" | Not yet executed | Pending Capture | - |
| TC-06 | Feature 1 | Upload PDF invoice | File saved, invoicePath stored in Product document | Not yet executed | Pending Capture | - |
| TC-07 | Feature 1 | Upload image invoice | File saved, invoicePath stored in Product document | Not yet executed | Pending Capture | - |
| TC-08 | Feature 1 | Upload unsupported file type | 400 error, "Only PDF, JPG, JPEG and PNG files are allowed" | Not yet executed | Pending Capture | - |
| TC-09 | Feature 1 | Edit product fields before saving | Product saved with edited values | Not yet executed | Pending Capture | - |
| TC-10 | Feature 1 | Missing required fields | Validation errors returned (400) | Not yet executed | Pending Capture | - |
| TC-11 | Feature 1 | Product creation persistence | Product visible after page refresh, stored in MongoDB | Not yet executed | Pending Capture | - |
| TC-12 | Feature 2 | Warranty claim creation | Claim created, claim number generated | Not Implemented - no claim routes/controllers exist | Not Implemented | - |
| TC-13 | Feature 2 | Claim status display | Claim status shown correctly | Not Implemented | Not Implemented | - |
| TC-14 | Feature 2 | Unauthorized claim access | 401/403 rejected | Not Implemented | Not Implemented | - |
| TC-15 | Feature 2 | Invalid claim input rejected | Validation errors | Not Implemented | Not Implemented | - |
| TC-16 | Feature 3 | 30-day expiry alert | Notification created for products expiring in 30 days | Partially - on-demand generation only | Partial | - |
| TC-17 | Feature 3 | 15-day expiry alert | Notification created for 15-day milestone | Not implemented - no 15-day notification type | Not Implemented | - |
| TC-18 | Feature 3 | 7-day expiry alert | Notification created for 7-day milestone | Partially - on-demand generation only | Partial | - |
| TC-19 | Feature 3 | Expired warranty notification | Notification created for expired products | Partially - on-demand generation only | Partial | - |
| TC-20 | Feature 3 | Duplicate notification prevention | No duplicate notifications for same product/type | Implemented via eventKey unique index | Partial | - |
| TC-21 | Feature 3 | Mark notification as read | isRead set to true | Implemented | Partial | - |
| TC-22 | Feature 3 | Scheduled job execution | Automatic background job runs | Not Implemented - notifications generated on-demand only | Blocked | - |
| TC-23 | Feature 4 | Maintenance schedule creation | Service record saved to MongoDB | Implemented | Pending Capture | - |
| TC-24 | Feature 4 | Upcoming maintenance display | Service records shown per product | Implemented | Pending Capture | - |
| TC-25 | Feature 4 | Overdue maintenance display | Past service dates visible | Implemented | Pending Capture | - |
| TC-26 | Feature 4 | Service cost recording | serviceCost stored and displayed | Implemented | Pending Capture | - |
| TC-27 | Feature 4 | Invalid date validation | 400 error for invalid service dates | Implemented via express-validator | Pending Capture | - |
| TC-28 | Feature 4 | MongoDB persistence | ServiceHistory documents stored and retrievable | Implemented | Pending Capture | - |
| TC-29 | Feature 5 | Total purchase expenditure | Calculated from user's products | Implemented (via /dashboard/stats) | Pending Capture | - |
| TC-30 | Feature 5 | Product count | Count of user's products | Implemented | Pending Capture | - |
| TC-31 | Feature 5 | Category-wise distribution | Products grouped by category | Implemented | Pending Capture | - |
| TC-32 | Feature 5 | Warranty status distribution | Active/Expiring/Expired counts | Implemented | Pending Capture | - |
| TC-33 | Feature 5 | Service expenditure total | Sum of serviceCost values | Not yet executed | Pending Capture | - |
| TC-34 | Feature 5 | Monthly spending trends | Not yet implemented | Not Implemented | Not Implemented | - |
| TC-35 | Feature 5 | Empty dataset handling | Empty state shown when no products | Implemented | Pending Capture | - |
| TC-36 | Feature 5 | Dashboard values vs DB verification | Independent calculation matches dashboard | Not yet executed | Pending Capture | - |

## Bugs Found
| Bug ID | Feature | Description | Severity | Status | Fix |
|---|---|---|---|---|---|
| B-01 | Feature 3 | No 15-day notification type | Medium | Not Fixed | Add notificationType 'expiring_15' to Notification schema and service |
| B-02 | Feature 3 | No scheduled/background job for notifications | Medium | Not Fixed | Implement cron job or scheduled task |
| B-03 | Feature 2 | Warranty Claim Management not implemented | High | Not Implemented | Implement claim routes, controllers, model |
| B-04 | Feature 1 | No AI/OCR invoice extraction - file upload only | Medium | Not Implemented | Add AI/OCR extraction or document as manual entry |

## Fixes Applied
| Fix ID | Feature | Description |
|---|---|---|
| None | N/A | No fixes applied yet - testing in progress |

## Remaining Issues
1. **No automated test suite** - All tests are manual
2. **Missing features** - Warranty claim management, AI extraction, scheduled notifications
3. **Missing 15-day milestone** - Notification system lacks the 15-day alert type required by the spec
4. **No MongoDB client tool installed** - Cannot query MongoDB directly for screenshots without Compass or mongosh

## Test Categories

### Automated Tests
- None present in the repository
- TESTING.md references backend syntax check and frontend build as passed

### Manual Tests
- TC-01 through TC-36 listed above
- Requires running application with configured MongoDB
- Requires MongoDB Compass or similar tool for database verification

### Not Executed
- All tests marked "Pending Capture" require running application
- Tests marked "Not Implemented" cannot be tested until features are built
- Tests marked "Blocked" require infrastructure changes
# WarrantyVault Testing Report

## Executed checks

| Test case | Expected result | Actual result | Status |
|---|---|---|---|
| Backend JavaScript syntax | Backend modules parse | `node --check` completed without syntax errors | Passed |
| Frontend production build | React client bundles | `npm run build` succeeded; Vite reported a bundle-size advisory | Passed |
| MongoDB connection | API connects using configured environment | MongoDB Atlas connection and server startup succeeded | Passed |
| Existing account authentication | Existing account can sign in | Browser sign-in reached the dashboard | Passed |
| Sample product seed | Ten owned products are inserted using existing model/helper | Ten inserted, then rerun skipped all ten; existing product remained | Passed |
| Dashboard and category data | API returns DB-derived totals and distribution | 11 total: 7 Active, 2 Expiring Soon, 2 Expired; categories verified | Passed |
| Warranty filters | Active, expiring, and expired endpoints return matching products | Endpoints returned 7, 2, and 2 products respectively | Passed |
| Products frontend | Signed-in user sees owned products | Browser rendered 11 rows, including all ten samples | Passed |
| Notification read and badge | Marking read removes unread badge count | Browser badge changed from 1 to 0; temporary test notification was deleted | Passed |

## Remaining workflow coverage

| Test case | Expected result | Actual result | Status |
|---|---|---|---|
| Registration and invalid login | Duplicate registration rejected; invalid credentials receive 401 | Not exercised in this test session | Pending |
| Unauthenticated/expired JWT access | Protected APIs return 401 | Not exercised in this test session | Pending |
| Product create/edit/delete through UI | Changes persist for owner; other users cannot modify records | Seed/read was verified; full CRUD workflow not exercised | Pending |
| Search, category filter, and sort controls | Results match selected query/options | Not exercised in this test session | Pending |
| Invoice upload/download authorization | Allowed files work and other users cannot access them | Not exercised in this test session | Pending |
| Service history CRUD | Records remain scoped to user and product | Not exercised in this test session | Pending |
| Profile and password changes | Valid changes persist; invalid requests are rejected | Not exercised in this test session | Pending |

## Notes

The ten provided sample products calculate to 6 Active, 2 Expiring Soon, and 2 Expired on 2026-12-14. This differs from the requested 5/3/2 distribution; the supplied dates, durations, and application calculation were kept unchanged. The account dashboard includes one pre-existing Active product, so its totals are 7/2/2 across 11 products.

The frontend build has a large-chunk advisory from the chart/application dependencies; it does not fail the build. No comprehensive automated test suite is currently included.

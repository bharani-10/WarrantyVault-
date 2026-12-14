const fs = require('fs');
const path = 'README.md';
let md = fs.readFileSync(path, 'utf8');
const eol = md.includes('\r\n') ? '\r\n' : '\n';
const start = md.indexOf('## Code0 AI Development Experience');
const end = md.indexOf('## Evidence and Testing');
if (start === -1 || end === -1 || end <= start) {
  console.error('Section markers not found:', start, end);
  process.exit(1);
}
const section = [
  '## Code0 AI Development Experience',
  '',
  'The Code0 VS Code extension was used during the Phase 7 evidence work on this project (2026-12-14). Code0 inspected the existing MERN codebase — models, routes, controllers, services, middleware, and React pages — and produced the verified evidence package under [`evidence/`](evidence/EVIDENCE-INDEX.md) plus the five activity reports below. Where functionality was missing or partial (invoice OCR extraction, warranty claims, a 15-day alert milestone, a background scheduler, expenditure analytics), that is reported honestly rather than presented as completed.',
  '',
  'Full downloadable report: [`evidence/08-code0-activity/Code0-Development-Activity-Reports.docx`](evidence/08-code0-activity/Code0-Development-Activity-Reports.docx) (generated from the Markdown reports in the same folder).',
  '',
  '## Specific Code0 Development Activities',
  '',
  '| No. | Development Activity | How Code0 Helped | Independent Verification | Final Outcome |',
  '|---|---|---|---|---|',
  '| 1 | [AI-Assisted Invoice Data Extraction](evidence/08-code0-activity/task-1-invoice-extraction.md) — inspect invoice upload/validation/storage flow | Reviewed `productController.js` (upload/download), `upload.js` (PDF/JPG/PNG, 5 MB), `Product.invoicePath`, `ProductForm`/`ProductDetails` UI; confirmed Multer-based upload with MIME+extension checks | Syntax-checked `productController.js`/`upload.js`; traced `POST`/`GET /api/products/:id/invoice`; confirmed paths stored in MongoDB | Invoice file upload verified working; **no AI/OCR extraction exists** (manual entry only) — documented in [`evidence/02-invoice-extraction/`](evidence/02-invoice-extraction/README.md) |',
  '| 2 | [Warranty Claim Management](evidence/08-code0-activity/task-2-warranty-claims.md) — check for any claim functionality | Searched all routes, controllers, models, `server.js` mounts, and client pages for claim code | Grep for “claim” across server/client; reviewed all 4 models (User, Product, ServiceHistory, Notification) | **Not implemented** — no claim endpoints, model, or UI; recorded as missing in [`evidence/03-warranty-claims/`](evidence/03-warranty-claims/README.md) |',
  '| 3 | [Smart Warranty Expiry Alerts](evidence/08-code0-activity/task-3-warranty-alerts.md) — verify 30/15/7-day + expired alert coverage | Reviewed `notificationService.generateNotifications`, Notification enum/index, notification routes/controllers, scheduler presence in `server.js` | Searched for `expiring_15`/`cron`/`setInterval` (absent); verified `{userId,eventKey}` unique index anti-duplicate logic | 30-day, 7-day and expired alerts implemented **on-demand only**; 15-day milestone and scheduled job missing — see [`evidence/04-warranty-alerts/`](evidence/04-warranty-alerts/README.md) |',
  '| 4 | [Product Maintenance and Service Reminders](evidence/08-code0-activity/task-4-maintenance.md) — verify service-history CRUD completeness | Reviewed `serviceController` CRUD, `serviceRoutes`, `ServiceHistory` model, `ServiceHistory.jsx` + `ProductDetails` UI flows | Syntax-checked `serviceController.js`; traced GET/POST/PUT/DELETE service endpoints and user-scoping | Service-record CRUD with cost + MongoDB persistence verified; no forward maintenance scheduling/reminder notifications — see [`evidence/05-maintenance/`](evidence/05-maintenance/README.md) |',
  '| 5 | [Advanced Warranty Analytics Dashboard](evidence/08-code0-activity/task-5-analytics.md) — verify dashboard data is DB-derived, not hardcoded | Reviewed `dashboardController.stats/recentProducts/expiringProducts`, dashboard routes, and `Dashboard.jsx` Recharts wiring | Syntax-checked `dashboardController.js`; traced `Product.find({userId})` counts; cross-checked `TESTING.md` live totals (11 products: 7 Active / 2 Expiring Soon / 2 Expired) | Product/warranty/category counts verified from MongoDB; expenditure, average price and monthly trends **not implemented** — see [`evidence/06-analytics/`](evidence/06-analytics/README.md) |',
  '',
].join(eol);
fs.writeFileSync(path, md.slice(0, start) + section + md.slice(end));
console.log('README Code0 section updated (' + section.length + ' chars, EOL=' + JSON.stringify(eol) + ')');

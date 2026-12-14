# Feature 2: Warranty Claim Management

## Requirement Summary

1. Successful claim creation
2. Product selection
3. Supporting document upload
4. Claim number generation
5. Claim status display
6. Status history
7. Claim retrieval from MongoDB
8. Unauthorized claim access being rejected
9. Invalid claim input being rejected
10. Claim updates being reflected in the application

## Implementation Status: NOT IMPLEMENTED

Comprehensive search of the codebase confirms no warranty claim functionality exists:

- **No routes:** No claim routes in `server/routes/` (authRoutes, dashboardRoutes, notificationRoutes, productRoutes, serviceRoutes, userRoutes, warrantyRoutes — none relate to claims)
- **No controllers:** No claimController.js in `server/controllers/`
- **No model:** No Claim.js in `server/models/` (only User, Product, ServiceHistory, Notification)
- **No frontend pages:** No Claims.jsx, ClaimDetails.jsx, or ClaimForm.jsx in `client/src/pages/`
- **No mounted route:** `server/server.js` mounts auth, users, products, warranties, dashboard, notifications, and services — nothing for claims
- **No App routes:** `client/src/App.jsx` has no claim-related routes

## Evidence

### API Evidence
None available — no claim endpoints exist.

### Database Evidence
None available — no Claim collection or model exists.

### Screenshot Evidence
None available — no claim UI exists.

## What Would Be Required to Implement

To satisfy Feature 2 evidence requirements, the following must be built:

1. `server/models/Claim.js` — Schema with userId, productId, claimNumber, status, statusHistory, documents
2. `server/controllers/claimController.js` — CRUD with ownership scoping, claim number generation
3. `server/routes/claimRoutes.js` — POST/GET/PUT/DELETE /api/claims endpoints
4. Mount route in `server/server.js`
5. `client/src/pages/Claims.jsx` — Claim list and detail pages
6. Routes in `client/src/App.jsx`

## Honest Assessment

Feature 2 is **not implemented**. Do not fabricate claim evidence. During evaluation, state clearly that warranty claim management is a planned feature not yet built, and show what does exist (product management, service history) instead. Attempting to present non-existent functionality as working would violate the authenticity rules in the assessment brief.
# WarrantyVault Testing Report

## Executed checks

| Test case | Expected result | Actual result | Status |
|---|---|---|---|
| Backend JavaScript syntax | All backend modules parse successfully | Node `--check` completed with no syntax errors | Passed |
| Frontend production build | React application bundles successfully | Vite production build completed; bundle-size warning only | Passed |
| Frontend route compilation | All imports and JSX compile | Vite transformed 2903 modules and produced `dist` | Passed |

## Workflow tests requiring runtime services

| Test case | Expected result | Actual result | Status |
|---|---|---|---|
| User registration | Duplicate emails rejected; password hashed; JWT issued | Not executed because MongoDB must be configured | Pending |
| Invalid login | 401 response with understandable message | Not executed | Pending |
| Protected route and API access | Missing or expired JWT returns 401 | Not executed | Pending |
| Product CRUD | User-owned product records create, read, update, and delete | Not executed | Pending |
| Warranty filtering | Dynamic status categories match expiry calculations | Not executed | Pending |
| Invoice upload and authorization | Allowed files upload; another user's file cannot download | Not executed | Pending |
| Service history CRUD | Records are scoped to product and authenticated user | Not executed | Pending |
| Search and filtering | Products match query, category, status, and sorting | Not executed | Pending |
| Profile and password update | Valid profile data and password changes persist | Not executed | Pending |
| Notification generation | Event keys prevent duplicates and unread state updates | Not executed | Pending |

## Environment required for pending tests
Configure `MONGO_URI` and `JWT_SECRET` in the root `.env`, start MongoDB, run the backend on port 5000, and run the Vite frontend on port 5173.

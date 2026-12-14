# Feature 1: AI-Assisted Invoice Data Extraction

## Requirement Summary

1. Successful PDF invoice upload
2. Successful image invoice upload
3. Extracted product name
4. Extracted brand
5. Extracted purchase date
6. Extracted purchase price
7. Extracted invoice number
8. Editing extracted information before saving
9. Successful product creation
10. Product and invoice data persisted in MongoDB
11. Unsupported file validation
12. Missing or unclear extraction information

## Implementation Analysis

### What Is Implemented

**File Upload System:**
- PDF and image (JPG, JPEG, PNG) upload via Multer middleware
- File size limit: 5 MB
- Files stored in `server/uploads/` with randomized filenames
- File paths stored in MongoDB `Product.invoicePath` and `Product.productImagePath`
- Upload endpoints:
  - `POST /api/products` (multipart: productImage + invoice fields)
  - `POST /api/products/:id/invoice` (single invoice file)
  - `PUT /api/products/:id` (replace invoice/image)
- Download endpoint: `GET /api/products/:id/invoice` (authenticated, ownership-checked)
- Frontend: ProductForm.jsx and ProductDetails.jsx upload UI

**Extraction Method:** None. The implementation is file storage only. There is no:
- AI model integration
- OCR service (Tesseract, etc.)
- PDF text parsing library
- Form field auto-population from invoice contents

### What Is NOT Implemented

| Requirement | Status | Notes |
|---|---|---|
| PDF invoice upload | ✅ Implemented | Stored, path in MongoDB |
| Image invoice upload | ✅ Implemented | JPG/JPEG/PNG accepted |
| Extracted product name | ❌ Not Implemented | No extraction — user types manually |
| Extracted brand | ❌ Not Implemented | No extraction |
| Extracted purchase date | ❌ Not Implemented | No extraction |
| Extracted purchase price | ❌ Not Implemented | No extraction |
| Extracted invoice number | ❌ Not Implemented | No extraction; no invoiceNumber field in Product model |
| Editing extracted info | ⚠️ Manual equivalent | User fills ProductForm fields before saving |
| Product creation | ✅ Implemented | POST /api/products with validation |
| MongoDB persistence | ✅ Implemented | Product document includes invoicePath |
| Unsupported file validation | ✅ Implemented | Multer fileFilter rejects non-PDF/JPG/PNG |
| Missing/unclear extraction info | ❌ Not Applicable | No extraction exists to fail |

## Evidence

### API Evidence
See `api-response/` folder:
- `upload-request.md` — Endpoint documentation, request format, curl example
- `upload-response.json` — Expected success/error responses based on controller source

### Database Evidence
See `database-verification/` folder:
- `product-document.json` — Example Product document with invoicePath field
- `verification-steps.md` — MongoDB queries to verify persistence

### Screenshot Evidence
**Pending Capture** — Screenshots must be taken from a running application. See checklist below.

## Manual Screenshot Checklist

To capture genuine evidence, run the application (`npm run dev` + `npm run dev:client`) and capture:

- [ ] `invoice-upload.png` — Product details page showing upload box, or ProductForm with invoice file selected
- [ ] `extraction-result.png` — N/A — no extraction step exists; capture product form with manually entered data instead
- [ ] `editable-product-form.png` — ProductForm.jsx with all fields filled (this is the manual-entry equivalent of "editing extracted info")
- [ ] Validation error screenshot — Attempt to upload a .txt file; capture error toast
- [ ] Product details page after save showing invoice download button

## Honest Assessment

Feature 1 as currently implemented provides **invoice file storage**, not AI-assisted extraction. The assessment requirement expects automatic extraction of product name, brand, date, price, and invoice number. Those capabilities do not exist in the codebase. Do not claim AI extraction during evaluation — describe it accurately as manual entry with invoice file attachment.
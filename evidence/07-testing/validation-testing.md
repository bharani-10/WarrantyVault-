# Validation Testing Documentation

## Validation Rules by Endpoint

### POST /api/auth/register
| Field | Rule | Error Message |
|---|---|---|
| name | required, non-empty | "Full name is required" |
| email | required, valid email format | "Enter a valid email" |
| password | min length 8 | "Password must be at least 8 characters" |
| confirmPassword | must match password | "Passwords do not match" |

### POST /api/products
| Field | Rule | Error Message |
|---|---|---|
| productName | required, non-empty | "Product name is required" |
| brand | required, non-empty | "Brand is required" |
| category | must be in allowed enum | "Choose a valid category" |
| purchaseDate | ISO8601, not in future | "Purchase date cannot be in the future" |
| warrantyDuration | integer, min 1 | "Warranty duration must be a positive number" |
| purchasePrice | float, min 0 | "Purchase price cannot be negative" |

### POST /api/products/:id/services
| Field | Rule | Error Message |
|---|---|---|
| serviceDate | ISO8601 date required | "Enter a valid service date" |
| serviceCenter | required, non-empty | "Service center is required" |
| serviceDescription | required, non-empty | "Service description is required" |
| serviceCost | float, min 0 | "Service cost cannot be negative" |

### File Upload Validation (Multer)
| Rule | Value |
|---|---|
| Allowed MIME types | application/pdf, image/jpeg, image/png |
| Allowed extensions | .pdf, .jpg, .jpeg, .png |
| Max file size | 5 MB |
| Error message | "Only PDF, JPG, JPEG and PNG files are allowed" |

## Invalid Input Test Cases

### Test V-01: Empty product name
- **Input:** POST /api/products with productName: ""
- **Expected:** 400, validation error "Product name is required"
- **Status:** Pending Capture

### Test V-02: Future purchase date
- **Input:** POST /api/products with purchaseDate tomorrow
- **Expected:** 400, "Purchase date cannot be in the future"
- **Status:** Pending Capture

### Test V-03: Negative purchase price
- **Input:** POST /api/products with purchasePrice: -10
- **Expected:** 400, "Purchase price cannot be negative"
- **Status:** Pending Capture

### Test V-04: Invalid category
- **Input:** POST /api/products with category: "InvalidCategory"
- **Expected:** 400, "Choose a valid category"
- **Status:** Pending Capture

### Test V-05: Short password on registration
- **Input:** POST /api/auth/register with password: "short"
- **Expected:** 400, "Password must be at least 8 characters"
- **Status:** Pending Capture

### Test V-06: Unsupported file upload
- **Input:** POST /api/products/:id/invoice with .txt file
- **Expected:** 400, "Only PDF, JPG, JPEG and PNG files are allowed"
- **Status:** Pending Capture

### Test V-07: Oversized file upload
- **Input:** PDF file larger than 5MB
- **Expected:** Multer limit error
- **Status:** Pending Capture

### Test V-08: Missing required fields on service record
- **Input:** POST /api/products/:id/services with empty serviceCenter
- **Expected:** 400, "Service center is required"
- **Status:** Pending Capture

## Notes
- Validation implemented with express-validator middleware
- Frontend also performs basic client-side validation (required attributes, min values)
- Error responses follow the pattern: { success: false, message: "..." } or validation errors array
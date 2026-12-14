POST /api/products/:id/invoice

Authentication: Required (Authorization: Bearer <JWT>)

Request:
- Content-Type: multipart/form-data
- Field: invoice (file)
- Allowed types: PDF, JPG, JPEG, PNG
- Max size: 5 MB

Success Response (200):
{
  "success": true,
  "message": "Invoice uploaded successfully",
  "invoicePath": "<absolute path to stored file>"
}

Error Responses:
- 404: { "success": false, "message": "Product not found" }
- 400: { "success": false, "message": "A PDF or image document is required" } (no file attached)
- 400: { "success": false, "message": "Only PDF, JPG, JPEG and PNG files are allowed" } (wrong type — from Multer fileFilter)
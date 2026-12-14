const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  productName: { type: String, required: true, trim: true },
  brand: { type: String, required: true, trim: true },
  category: { type: String, required: true, enum: ['Electronics', 'Home Appliances', 'Mobile Phones', 'Laptops', 'Furniture', 'Accessories', 'Other'] },
  purchaseDate: { type: Date, required: true },
  warrantyDuration: { type: Number, required: true, min: 1 },
  warrantyExpiryDate: { type: Date, required: true },
  purchasePrice: { type: Number, required: true, min: 0 },
  serialNumber: { type: String, trim: true, default: '' },
  description: { type: String, trim: true, maxlength: 2000, default: '' },
  productImagePath: { type: String, default: '' },
  invoicePath: { type: String, default: '' },
}, { timestamps: true });

productSchema.index({ userId: 1, productName: 1 });

module.exports = mongoose.model('Product', productSchema);

const fs = require('fs');
const path = require('path');
const Product = require('../models/Product');
const ServiceHistory = require('../models/ServiceHistory');
const asyncHandler = require('../utils/asyncHandler');
const { calculateWarrantyExpiry, getWarrantyStatus, decorateWithWarranty } = require('../services/warrantyService');

const findOwnedProduct = (id, userId) => Product.findOne({ _id: id, userId });

const listProducts = asyncHandler(async (req, res) => {
  const { search, category, status, sort = '-purchaseDate' } = req.query;
  const query = { userId: req.user.id };
  if (search) query.$or = [{ productName: { $regex: search, $options: 'i' } }, { brand: { $regex: search, $options: 'i' } }];
  if (category) query.category = category;

  let products = await Product.find(query).sort(sort);
  products = products.map(decorateWithWarranty);
  if (status) products = products.filter((product) => product.status === status);
  res.json({ success: true, count: products.length, products });
});

const getProduct = asyncHandler(async (req, res) => {
  const product = await findOwnedProduct(req.params.id, req.user.id);
  if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
  const services = await ServiceHistory.find({ productId: product._id, userId: req.user.id }).sort('-serviceDate');
  res.json({ success: true, product: decorateWithWarranty(product), services });
});

const createProduct = asyncHandler(async (req, res) => {
  const purchaseDate = new Date(req.body.purchaseDate);
  const warrantyExpiryDate = calculateWarrantyExpiry(purchaseDate, req.body.warrantyDuration);
  const productImage = req.files?.productImage?.[0];
  const invoice = req.files?.invoice?.[0];
  const product = await Product.create({
    ...req.body,
    userId: req.user.id,
    purchaseDate,
    warrantyExpiryDate,
    productImagePath: productImage ? path.resolve(productImage.path) : '',
    invoicePath: invoice ? path.resolve(invoice.path) : '',
  });
  res.status(201).json({ success: true, product: decorateWithWarranty(product) });
});

const updateProduct = asyncHandler(async (req, res) => {
  const existing = await findOwnedProduct(req.params.id, req.user.id);
  if (!existing) return res.status(404).json({ success: false, message: 'Product not found' });

  const purchaseDate = req.body.purchaseDate ? new Date(req.body.purchaseDate) : existing.purchaseDate;
  const warrantyDuration = req.body.warrantyDuration ?? existing.warrantyDuration;
  const warrantyExpiryDate = calculateWarrantyExpiry(purchaseDate, warrantyDuration);
  const productImage = req.files?.productImage?.[0];
  const invoice = req.files?.invoice?.[0];
  const updates = { ...req.body, purchaseDate, warrantyExpiryDate };
  if (productImage) {
    if (existing.productImagePath && fs.existsSync(existing.productImagePath)) fs.unlinkSync(existing.productImagePath);
    updates.productImagePath = path.resolve(productImage.path);
  }
  if (invoice) {
    if (existing.invoicePath && fs.existsSync(existing.invoicePath)) fs.unlinkSync(existing.invoicePath);
    updates.invoicePath = path.resolve(invoice.path);
  }
  const product = await Product.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    updates,
    { new: true, runValidators: true },
  );
  res.json({ success: true, product: decorateWithWarranty(product) });
});

const deleteProduct = asyncHandler(async (req, res) => {
  const product = await findOwnedProduct(req.params.id, req.user.id);
  if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
  for (const filePath of [product.productImagePath, product.invoicePath]) {
    if (filePath && fs.existsSync(filePath)) fs.unlinkSync(filePath);
  }
  await ServiceHistory.deleteMany({ productId: product._id, userId: req.user.id });
  await product.deleteOne();
  res.json({ success: true, message: 'Product deleted successfully' });
});

const uploadInvoice = asyncHandler(async (req, res) => {
  const product = await findOwnedProduct(req.params.id, req.user.id);
  if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
  if (!req.file) return res.status(400).json({ success: false, message: 'A PDF or image document is required' });
  if (product.invoicePath && fs.existsSync(product.invoicePath)) fs.unlinkSync(product.invoicePath);
  product.invoicePath = path.resolve(req.file.path);
  await product.save();
  res.json({ success: true, message: 'Invoice uploaded successfully', invoicePath: product.invoicePath });
});

const downloadInvoice = asyncHandler(async (req, res) => {
  const product = await findOwnedProduct(req.params.id, req.user.id);
  if (!product?.invoicePath) return res.status(404).json({ success: false, message: 'Invoice not found' });
  if (!fs.existsSync(product.invoicePath)) return res.status(404).json({ success: false, message: 'Stored invoice file is missing' });
  res.download(product.invoicePath);
});

module.exports = { listProducts, getProduct, createProduct, updateProduct, deleteProduct, uploadInvoice, downloadInvoice };

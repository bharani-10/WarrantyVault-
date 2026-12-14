const Product = require('../models/Product');
const ServiceHistory = require('../models/ServiceHistory');
const asyncHandler = require('../utils/asyncHandler');

const ensureOwnedProduct = (productId, userId) => Product.findOne({ _id: productId, userId });

const getServices = asyncHandler(async (req, res) => {
  if (!(await ensureOwnedProduct(req.params.id, req.user.id))) return res.status(404).json({ success: false, message: 'Product not found' });
  const services = await ServiceHistory.find({ productId: req.params.id, userId: req.user.id }).sort('-serviceDate');
  res.json({ success: true, services });
});

const addService = asyncHandler(async (req, res) => {
  if (!(await ensureOwnedProduct(req.params.id, req.user.id))) return res.status(404).json({ success: false, message: 'Product not found' });
  const service = await ServiceHistory.create({ ...req.body, productId: req.params.id, userId: req.user.id });
  res.status(201).json({ success: true, service });
});

const updateService = asyncHandler(async (req, res) => {
  const service = await ServiceHistory.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    req.body,
    { new: true, runValidators: true },
  );
  if (!service) return res.status(404).json({ success: false, message: 'Service record not found' });
  res.json({ success: true, service });
});

const deleteService = asyncHandler(async (req, res) => {
  const service = await ServiceHistory.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
  if (!service) return res.status(404).json({ success: false, message: 'Service record not found' });
  res.json({ success: true, message: 'Service record deleted successfully' });
});

module.exports = { getServices, addService, updateService, deleteService };

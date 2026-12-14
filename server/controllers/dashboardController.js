const Product = require('../models/Product');
const asyncHandler = require('../utils/asyncHandler');
const { decorateWithWarranty } = require('../services/warrantyService');

const getUserProducts = async (userId) => Product.find({ userId }).sort('-createdAt');

const stats = asyncHandler(async (req, res) => {
  const products = await getUserProducts(req.user.id);
  const decorated = products.map(decorateWithWarranty);
  const counts = {
    totalProducts: decorated.length,
    activeWarranties: decorated.filter((product) => product.status === 'Active').length,
    expiringSoon: decorated.filter((product) => product.status === 'Expiring Soon').length,
    expiredWarranties: decorated.filter((product) => product.status === 'Expired').length,
  };
  const categoryDistribution = decorated.reduce((result, product) => {
    result[product.category] = (result[product.category] || 0) + 1;
    return result;
  }, {});
  res.json({ success: true, stats: counts, categoryDistribution });
});

const recentProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ userId: req.user.id }).sort('-createdAt').limit(5);
  res.json({ success: true, products: products.map(decorateWithWarranty) });
});

const expiringProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ userId: req.user.id }).sort('warrantyExpiryDate').limit(20);
  const expiring = products.map(decorateWithWarranty).filter((product) => product.status === 'Expiring Soon' || product.status === 'Expired');
  res.json({ success: true, products: expiring });
});

module.exports = { stats, recentProducts, expiringProducts };

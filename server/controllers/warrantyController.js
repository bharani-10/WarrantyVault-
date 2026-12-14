const Product = require('../models/Product');
const asyncHandler = require('../utils/asyncHandler');
const { decorateWithWarranty } = require('../services/warrantyService');

const listWarranties = (filter) => asyncHandler(async (req, res) => {
  const products = await Product.find({ userId: req.user.id }).sort('warrantyExpiryDate');
  let warranties = products.map(decorateWithWarranty);
  if (filter) warranties = warranties.filter((product) => product.status === filter);
  res.json({ success: true, count: warranties.length, warranties });
});

module.exports = {
  allWarranties: listWarranties(null),
  activeWarranties: listWarranties('Active'),
  expiringWarranties: listWarranties('Expiring Soon'),
  expiredWarranties: listWarranties('Expired'),
};

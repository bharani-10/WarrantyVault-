const MS_PER_DAY = 24 * 60 * 60 * 1000;

function calculateWarrantyExpiry(purchaseDate, warrantyDuration) {
  const expiry = new Date(purchaseDate);
  expiry.setMonth(expiry.getMonth() + Number(warrantyDuration));
  return expiry;
}

function getWarrantyStatus(expiryDate, referenceDate = new Date()) {
  const today = new Date(referenceDate);
  today.setHours(0, 0, 0, 0);
  const expiry = new Date(expiryDate);
  expiry.setHours(0, 0, 0, 0);
  const remainingDays = Math.ceil((expiry - today) / MS_PER_DAY);

  if (remainingDays < 0) return { status: 'Expired', remainingDays };
  if (remainingDays <= 30) return { status: 'Expiring Soon', remainingDays };
  return { status: 'Active', remainingDays };
}

function decorateWithWarranty(product) {
  const plain = typeof product.toObject === 'function' ? product.toObject() : { ...product };
  return { ...plain, ...getWarrantyStatus(plain.warrantyExpiryDate) };
}

module.exports = { calculateWarrantyExpiry, getWarrantyStatus, decorateWithWarranty };

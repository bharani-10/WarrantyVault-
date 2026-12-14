const Notification = require('../models/Notification');
const Product = require('../models/Product');
const { getWarrantyStatus } = require('./warrantyService');

const generateNotifications = async (userId) => {
  const products = await Product.find({ userId });
  for (const product of products) {
    const { status, remainingDays } = getWarrantyStatus(product.warrantyExpiryDate);
    let notificationType = null;
    let title = '';
    let message = '';

    if (status === 'Expired') {
      notificationType = 'expired';
      title = 'Warranty expired';
      message = `${product.productName} warranty has expired.`;
    } else if (remainingDays <= 7) {
      notificationType = 'expiring_7';
      title = 'Warranty expires within 7 days';
      message = `${product.productName} expires in ${remainingDays} day${remainingDays === 1 ? '' : 's'}.`;
    } else if (remainingDays <= 30) {
      notificationType = 'expiring_30';
      title = 'Warranty expires soon';
      message = `${product.productName} expires in ${remainingDays} days.`;
    }

    if (notificationType) {
      const eventKey = `${product._id}:${notificationType}`;
      await Notification.updateOne(
        { userId, eventKey },
        { $setOnInsert: { userId, productId: product._id, title, message, notificationType, eventKey, isRead: false } },
        { upsert: true },
      );
    }
  }
};

module.exports = { generateNotifications };

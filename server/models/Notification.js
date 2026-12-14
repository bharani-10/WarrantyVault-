const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  title: { type: String, required: true },
  message: { type: String, required: true },
  notificationType: { type: String, required: true, enum: ['expiring_30', 'expiring_7', 'expired'] },
  isRead: { type: Boolean, default: false },
  eventKey: { type: String, required: true },
}, { timestamps: true });

notificationSchema.index({ userId: 1, eventKey: 1 }, { unique: true });

module.exports = mongoose.model('Notification', notificationSchema);

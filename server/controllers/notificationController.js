const Notification = require('../models/Notification');
const asyncHandler = require('../utils/asyncHandler');
const { generateNotifications } = require('../services/notificationService');

const getNotifications = asyncHandler(async (req, res) => {
  await generateNotifications(req.user.id);
  const notifications = await Notification.find({ userId: req.user.id }).populate('productId', 'productName').sort('-createdAt');
  res.json({ success: true, notifications });
});

const markRead = asyncHandler(async (req, res) => {
  const notification = await Notification.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    { isRead: true },
    { new: true },
  );
  if (!notification) return res.status(404).json({ success: false, message: 'Notification not found' });
  res.json({ success: true, notification });
});

const markAllRead = asyncHandler(async (req, res) => {
  await Notification.updateMany({ userId: req.user.id, isRead: false }, { isRead: true });
  res.json({ success: true, message: 'All notifications marked as read' });
});

module.exports = { getNotifications, markRead, markAllRead };

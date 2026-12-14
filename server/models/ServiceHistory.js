const mongoose = require('mongoose');

const serviceHistorySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true, index: true },
  serviceDate: { type: Date, required: true },
  serviceCenter: { type: String, required: true, trim: true },
  serviceDescription: { type: String, required: true, trim: true, maxlength: 2000 },
  serviceCost: { type: Number, required: true, min: 0 },
}, { timestamps: true });

module.exports = mongoose.model('ServiceHistory', serviceHistorySchema);

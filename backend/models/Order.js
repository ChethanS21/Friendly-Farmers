import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  userId: { // this will be populated to get customer name
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  items: { type: Array, required: true },
  address: {
    type: Object,
    required: true
  },
  deliveryStatus: {
    type: String,
    default: 'Pending' // Pending, Accepted, Delivered
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'DeliveryPartner',
    default: null
  }
}, {
  timestamps: true
});

const Order = mongoose.models.Order || mongoose.model('Order', orderSchema);
export default Order;
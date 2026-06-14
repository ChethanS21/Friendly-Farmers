import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  items: {
    type: Array,
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  address: {
    type: Object,
    required: true
  },
  status: {
    type: String,
    enum: ['Pending', 'Order Placed', 'Accepted', 'Delivered'], // ✅ Included 'Pending'
    default: 'Pending'
  },
  paymentMethod: {
    type: String,
    required: true
  },
  payment: {
    type: Boolean,
    required: true,
    default: false
  },
  date: {
    type: Number,
    required: true
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'DeliveryPartner',
    default: null
  }
});

// ✅ Corrected model export to use a consistent name
const Order = mongoose.models.Order || mongoose.model('Order', orderSchema);

export default Order;

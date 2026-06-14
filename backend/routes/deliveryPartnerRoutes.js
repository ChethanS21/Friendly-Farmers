// routes/DeliveryRoutes.js
import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import DeliveryPartner from '../models/DeliveryPartner.js';
import Order from '../models/Order.js';
import User from '../models/userModel.js';

const router = express.Router();

// Delivery Partner Signup
router.post('/signup', async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const exists = await DeliveryPartner.findOne({ email });
    if (exists) return res.json({ success: false, message: 'Already registered' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const partner = new DeliveryPartner({ name, email, password: hashedPassword });
    await partner.save();

    const token = jwt.sign({ id: partner._id }, process.env.JWT_SECRET);
    res.json({ success: true, token, partner });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Delivery Partner Login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const partner = await DeliveryPartner.findOne({ email });
    if (!partner) return res.json({ success: false, message: 'Not found' });

    const isMatch = await bcrypt.compare(password, partner.password);
    if (!isMatch) return res.json({ success: false, message: 'Invalid credentials' });

    const token = jwt.sign({ id: partner._id }, process.env.JWT_SECRET);
    res.json({ success: true, token, partner });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get unassigned orders (to be shown in delivery dashboard)
router.get('/orders', async (req, res) => {
  try {
    const orders = await Order.find({ assignedTo: null })
      .populate('userId', 'name') // this fetches user name
      .lean();

    res.json({ success: true, orders });
  } catch (err) {
    console.error("Error fetching orders:", err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// Accept Order
router.post('/orders/accept', async (req, res) => {
  const { orderId, partnerId } = req.body;
  try {
    const order = await Order.findByIdAndUpdate(
      orderId,
      { assignedTo: partnerId, deliveryStatus: 'Accepted' },
      { new: true }
    );
    res.json({ success: true, message: 'Order accepted', order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Mark as Delivered
router.post('/orders/delivered', async (req, res) => {
  const { orderId } = req.body;
  try {
    const order = await Order.findByIdAndUpdate(
      orderId,
      { deliveryStatus: 'Delivered' },
      { new: true }
    );
    res.json({ success: true, message: 'Order marked as delivered', order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
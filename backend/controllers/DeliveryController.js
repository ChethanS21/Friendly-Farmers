import DeliveryPartner from '../models/DeliveryPartner.js';
import Order from '../models/Order.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export const signup = async (req, res) => {
  const { name, email, password } = req.body;
  const hash = await bcrypt.hash(password, 10);
  const partner = new DeliveryPartner({ name, email, password: hash });
  await partner.save();
  res.send({ message: 'Signup successful' });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const partner = await DeliveryPartner.findOne({ email });
  if (!partner) return res.status(404).send({ error: 'Not found' });

  const match = await bcrypt.compare(password, partner.password);
  if (!match) return res.status(401).send({ error: 'Invalid credentials' });

  const token = jwt.sign({ id: partner._id }, 'secret_key');
  res.send({ token, partner });
};

export const getOrders = async (req, res) => {
  const orders = await Order.find({ status: 'Pending' });
  res.send(orders);
};

export const acceptOrder = async (req, res) => {
  const { orderId, partnerId } = req.body;
  await Order.findByIdAndUpdate(orderId, {
    status: 'Accepted',
    assignedTo: partnerId
  });
  await DeliveryPartner.findByIdAndUpdate(partnerId, {
    $push: { acceptedOrders: orderId }
  });
  res.send({ message: 'Order accepted' });
};

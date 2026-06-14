// backend/models/DeliveryPartner.js
import mongoose from 'mongoose';

const deliveryPartnerSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
});

const DeliveryPartner = mongoose.model('DeliveryPartner', deliveryPartnerSchema);

export default DeliveryPartner;

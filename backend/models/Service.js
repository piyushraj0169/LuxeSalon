import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  duration: { type: Number, required: true }, // in minutes
  category: { type: String, enum: ['Basic', 'Pro', 'VIP'], required: true },
  features: [{ type: String }]
}, { timestamps: true });

export default mongoose.model('Service', serviceSchema);

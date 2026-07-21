const mongoose = require('mongoose');

const equipmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    description: String,
    specifications: { type: Map, of: String },
    images: [String],
    pricePerDay: { type: Number, required: true, min: 0 },
    quantity: { type: Number, default: 1, min: 0 },
    available: { type: Number, default: 1, min: 0 },
    condition: { type: String, enum: ['new', 'excellent', 'good', 'fair'], default: 'good' },
    location: String,
    warranty: String,
    maintenanceCertificate: String,
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    ownerType: { type: String, enum: ['supplier', 'hospital'], required: true },
    ratingAvg: { type: Number, default: 0 },
    ratingCount: { type: Number, default: 0 },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  },
  { timestamps: true }
);

equipmentSchema.index({ name: 'text', description: 'text', location: 'text' });
module.exports = mongoose.model('Equipment', equipmentSchema);

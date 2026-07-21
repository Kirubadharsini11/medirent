const mongoose = require('mongoose');

const rentalSchema = new mongoose.Schema(
  {
    equipment: { type: mongoose.Schema.Types.ObjectId, ref: 'Equipment', required: true },
    renter: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // hospital/clinic
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },  // supplier OR hospital (HEEN)
    ownerType: { type: String, enum: ['supplier', 'hospital'], required: true },
    quantity: { type: Number, default: 1, min: 1 },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    days: Number,
    pricePerDay: Number,
    totalAmount: Number,
    emergency: { type: Boolean, default: false },
    notes: String,
    status: {
      type: String,
      enum: [
        'pending',
        'approved',
        'rejected',
        'out_for_delivery',
        'delivered',
        'active',
        'return_requested',
        'completed',
        'cancelled',
      ],
      default: 'pending',
    },
    isExchange: { type: Boolean, default: false }, // HEEN
    damageReport: String,
    timeline: [
      {
        status: String,
        at: { type: Date, default: Date.now },
        by: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        note: String,
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Rental', rentalSchema);

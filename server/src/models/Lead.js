import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['booking', 'inquiry', 'contact'],
    required: true,
  },
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  phone: { type: String, trim: true },
  service: { type: String, trim: true },
  message: { type: String, trim: true },

  // booking-specific (Residential)
  preferredDate: { type: Date },
  homeSize: { type: String, trim: true },

  // inquiry-specific (Commercial)
  company: { type: String, trim: true },
  region: { type: String, trim: true },
}, {
  timestamps: true,
});

export default mongoose.model('Lead', leadSchema);

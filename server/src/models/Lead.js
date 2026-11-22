import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema(
  {
    salonName: { type: String, required: true, trim: true, maxlength: 120 },
    city: { type: String, required: true, trim: true, maxlength: 80 },
    staffSize: { type: String, required: true, trim: true, maxlength: 40 },
    whatsapp: { type: String, required: true, trim: true, maxlength: 40 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 120 },
    message: { type: String, trim: true, maxlength: 1000, default: '' },
    source: { type: String, enum: ['pilot', 'demo', 'pricing'], default: 'pilot' },
  },
  { timestamps: true }
);

export default mongoose.model('Lead', leadSchema);

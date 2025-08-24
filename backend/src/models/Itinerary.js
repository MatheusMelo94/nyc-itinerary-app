import mongoose from 'mongoose';

const itineraryItemSchema = new mongoose.Schema(
  {
    activity: { type: mongoose.Schema.Types.ObjectId, ref: 'Activity', required: true },
    date: { type: String, required: true },       // YYYY-MM-DD
    order: { type: Number, required: true, min: 0, default: 0 },
    startTime: { type: String },                  // "HH:mm"
    endTime: { type: String },
    note: { type: String, maxlength: 500 },
    snapshot: {
      title: String,
      category: String,
      price: Number,
      isIndoor: Boolean,
      coordinates: { type: [Number] },           
    },
  },
  { _id: false }
);

const itinerarySchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    startDate: { type: String, required: true },  // YYYY-MM-DD
    endDate: { type: String, required: true },
    status: { type: String, enum: ['draft', 'published', 'completed'], default: 'draft', index: true },
    items: { type: [itineraryItemSchema], default: [] },
    metadata: {
      totalEstimatedMinutes: { type: Number, default: 0 },
      totalEstimatedCost: { type: Number, default: 0 },
      optimizer: {
        strategy: { type: String },
        version: { type: String },
        lastRunAt: { type: Date },
      },
    },
  },
  { timestamps: true }
);

itinerarySchema.index({ user: 1, title: 1 });

export default mongoose.model('Itinerary', itinerarySchema);

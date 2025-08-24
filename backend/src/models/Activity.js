import mongoose from 'mongoose';

const activitySchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },

  description: {
    type: String,
    trim: true
  },

  category: {
    type: String,
    enum: [
      'museums',
      'parks',
      'restaurants',
      'shopping',
      'theater',
      'nightlife',
      'outdoor',
      'historical',
      'family',
      'entertainment'
    ],
    required: true
  },

  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 4
  },

  price: {
    type: Number,
    min: 0,
    default: 0
  },

  duration: {
    type: Number,
    default: 60
  },

  isIndoor: {
    type: Boolean,
    default: true
  },

  location: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Location',
    required: true
  },

  externalIds: {
    google: { type: String },
    yelp: { type: String },
    foursquare: { type: String }
  }

}, {
  timestamps: true
});

activitySchema.index({ title: 'text', description: 'text' });

export default mongoose.model('Activity', activitySchema);

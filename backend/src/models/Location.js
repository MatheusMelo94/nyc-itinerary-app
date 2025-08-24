import mongoose from 'mongoose';

const locationSchema = new mongoose.Schema({
  coordinates: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point',
      required: true
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: true
    }
  },

  address: {
    street: { type: String },
    city: { type: String },
    state: { type: String },
    postalCode: { type: String },
    country: { type: String }
  },

  borough: {
    type: String,
    enum: ['Manhattan', 'Brooklyn', 'Queens', 'Bronx', 'Staten Island'],
    required: false
  },

  neighborhood: {
    type: String
  }

}, {
  timestamps: true
});

// 🔍 Geospatial index for $near and maps
locationSchema.index({ coordinates: '2dsphere' });

export default mongoose.model('Location', locationSchema);

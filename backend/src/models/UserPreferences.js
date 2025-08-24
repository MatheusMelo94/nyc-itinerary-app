import mongoose from 'mongoose';

const userPreferencesSchema = new mongoose.Schema({
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true // ensures one-to-one relationship
    },
  
    interests: {
      type: [String],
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
      default: [],
      validate: {
        validator: function (arr) {
          return arr.length <= 10;
        },
        message: 'You can select up to 10 interests.'
      }
    },
  
    budget: {
      min: {
        type: Number,
        required: true,
        min: 0,
        default: 0
      },
      max: {
        type: Number,
        required: true,
        min: 0,
        default: 150
      }
    },
  
    mobility: {
      type: String,
      enum: ['limited', 'moderate', 'high'],
      default: 'moderate'
    },
  
    groupSize: {
      type: Number,
      min: 1,
      max: 20,
      default: 1
    },

    englishLevel: {
      type: String,
      enum: ['basic', 'intermediate', 'advanced', 'native'],
      default: 'intermediate'
    },

    groupEnglishLevel: {
      type: String,
      enum: ['basic', 'intermediate', 'advanced', 'native'],
      default: 'basic'
    },

    travelCompanions: [{
      name: {
        type: String,
        required: true
      },
      age: {
        type: Number,
        min: 0,
        max: 120
      },
      relation: {
        type: String,
        enum: ['spouse', 'partner', 'child', 'daughter', 'son', 'parent', 'friend', 'colleague', 'other'],
        default: 'other'
      }
    }]
  
  }, {
    timestamps: true
  });

  const UserPreferences = mongoose.model('UserPreferences', userPreferencesSchema);
  export default UserPreferences;
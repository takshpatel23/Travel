const mongoose = require('mongoose');

const itinerarySchema = new mongoose.Schema({
  tripId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Trip',
    required: true
  },
  days: [{
    day: {
      type: Number,
      required: true
    },
    date: {
      type: Date,
      required: true
    },
    city: {
      type: String,
      required: true
    },
    country: {
      type: String,
      required: true
    },
    activities: [{
      name: {
        type: String,
        required: true
      },
      description: {
        type: String,
        required: true
      },
      type: {
        type: String,
        enum: ['sightseeing', 'food', 'adventure', 'culture', 'shopping', 'transport', 'accommodation'],
        default: 'sightseeing'
      },
      startTime: String,
      endTime: String,
      duration: Number, // in minutes
      estimatedCost: {
        type: Number,
        default: 0
      },
      location: {
        address: String,
        coordinates: {
          lat: Number,
          lng: Number
        }
      },
      notes: String,
      images: [String]
    }],
    accommodation: {
      name: String,
      type: String,
      cost: Number,
      address: String
    },
    transport: {
      from: String,
      to: String,
      mode: String,
      cost: Number,
      duration: Number
    }
  }],
  totalCost: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update timestamp on save
itinerarySchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Itinerary', itinerarySchema);


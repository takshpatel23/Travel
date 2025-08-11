const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  description: {
    type: String,
    trim: true
  },
  coverPhoto: {
    type: String,
    default: ''
  },
  destinations: [{
    city: String,
    country: String,
    arrivalDate: Date,
    departureDate: Date
  }],
  travelStyle: {
    type: String,
    enum: ['adventure', 'leisure', 'cultural', 'business', 'family'],
    default: 'leisure'
  },
  numberOfPeople: {
    type: Number,
    default: 1
  },
  budget: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['planning', 'active', 'completed', 'cancelled'],
    default: 'planning'
  },
  isPublic: {
    type: Boolean,
    default: false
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
tripSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Trip', tripSchema);

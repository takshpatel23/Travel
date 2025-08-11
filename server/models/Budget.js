const mongoose = require('mongoose');

const budgetSchema = new mongoose.Schema({
  tripId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Trip',
    required: true
  },
  totalBudget: {
    type: Number,
    required: true
  },
  categories: {
    accommodation: {
      budgeted: { type: Number, default: 0 },
      spent: { type: Number, default: 0 },
      currency: { type: String, default: 'USD' }
    },
    transport: {
      budgeted: { type: Number, default: 0 },
      spent: { type: Number, default: 0 },
      currency: { type: String, default: 'USD' }
    },
    activities: {
      budgeted: { type: Number, default: 0 },
      spent: { type: Number, default: 0 },
      currency: { type: String, default: 'USD' }
    },
    food: {
      budgeted: { type: Number, default: 0 },
      spent: { type: Number, default: 0 },
      currency: { type: String, default: 'USD' }
    },
    shopping: {
      budgeted: { type: Number, default: 0 },
      spent: { type: Number, default: 0 },
      currency: { type: String, default: 'USD' }
    },
    misc: {
      budgeted: { type: Number, default: 0 },
      spent: { type: Number, default: 0 },
      currency: { type: String, default: 'USD' }
    }
  },
  expenses: [{
    description: {
      type: String,
      required: true
    },
    amount: {
      type: Number,
      required: true
    },
    category: {
      type: String,
      enum: ['accommodation', 'transport', 'activities', 'food', 'shopping', 'misc'],
      required: true
    },
    date: {
      type: Date,
      default: Date.now
    },
    location: String,
    notes: String
  }],
  currency: {
    type: String,
    default: 'USD'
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
budgetSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Calculate total spent
budgetSchema.methods.calculateTotalSpent = function() {
  return Object.values(this.categories).reduce((total, category) => {
    return total + category.spent;
  }, 0);
};

// Calculate remaining budget
budgetSchema.methods.calculateRemaining = function() {
  return this.totalBudget - this.calculateTotalSpent();
};

module.exports = mongoose.model('Budget', budgetSchema);

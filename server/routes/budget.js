const express = require('express');
const { body, validationResult } = require('express-validator');
const Budget = require('../models/Budget');
const Trip = require('../models/Trip');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/budget/:tripId
// @desc    Get budget for a specific trip
// @access  Private
router.get('/:tripId', auth, async (req, res) => {
  try {
    // Verify trip belongs to user
    const trip = await Trip.findOne({ _id: req.params.tripId, userId: req.user._id });
    if (!trip) {
      return res.status(404).json({ error: 'Trip not found' });
    }

    let budget = await Budget.findOne({ tripId: req.params.tripId });
    
    if (!budget) {
      // Create default budget if none exists
      budget = new Budget({
        tripId: req.params.tripId,
        totalBudget: trip.budget || 0,
        categories: {
          accommodation: { budgeted: 0, spent: 0, currency: 'USD' },
          transport: { budgeted: 0, spent: 0, currency: 'USD' },
          activities: { budgeted: 0, spent: 0, currency: 'USD' },
          food: { budgeted: 0, spent: 0, currency: 'USD' },
          shopping: { budgeted: 0, spent: 0, currency: 'USD' },
          misc: { budgeted: 0, spent: 0, currency: 'USD' }
        }
      });
      await budget.save();
    }

    // Calculate totals
    const totalSpent = budget.calculateTotalSpent();
    const remaining = budget.calculateRemaining();

    res.json({
      budget,
      totalSpent,
      remaining,
      percentageUsed: budget.totalBudget > 0 ? (totalSpent / budget.totalBudget) * 100 : 0
    });
  } catch (error) {
    console.error('Get budget error:', error);
    res.status(500).json({ error: 'Server error while fetching budget' });
  }
});

// @route   POST /api/budget/:tripId
// @desc    Create or update budget for a trip
// @access  Private
router.post('/:tripId', auth, [
  body('totalBudget').isFloat({ min: 0 }).withMessage('Valid total budget is required'),
  body('categories').isObject().withMessage('Categories must be an object'),
  body('currency').optional().isLength({ min: 3, max: 3 }).withMessage('Currency must be 3 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    // Verify trip belongs to user
    const trip = await Trip.findOne({ _id: req.params.tripId, userId: req.user._id });
    if (!trip) {
      return res.status(404).json({ error: 'Trip not found' });
    }

    const { totalBudget, categories, currency } = req.body;

    let budget = await Budget.findOne({ tripId: req.params.tripId });
    
    if (budget) {
      // Update existing budget
      budget.totalBudget = totalBudget;
      budget.categories = { ...budget.categories, ...categories };
      if (currency) budget.currency = currency;
    } else {
      // Create new budget
      budget = new Budget({
        tripId: req.params.tripId,
        totalBudget,
        categories,
        currency: currency || 'USD'
      });
    }

    await budget.save();

    res.json({
      message: 'Budget updated successfully',
      budget
    });
  } catch (error) {
    console.error('Update budget error:', error);
    res.status(500).json({ error: 'Server error while updating budget' });
  }
});

// @route   POST /api/budget/:tripId/expenses
// @desc    Add an expense to the budget
// @access  Private
router.post('/:tripId/expenses', auth, [
  body('description').trim().isLength({ min: 1 }).withMessage('Description is required'),
  body('amount').isFloat({ min: 0 }).withMessage('Valid amount is required'),
  body('category').isIn(['accommodation', 'transport', 'activities', 'food', 'shopping', 'misc']).withMessage('Valid category is required'),
  body('location').optional().trim(),
  body('notes').optional().trim()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    // Verify trip belongs to user
    const trip = await Trip.findOne({ _id: req.params.tripId, userId: req.user._id });
    if (!trip) {
      return res.status(404).json({ error: 'Trip not found' });
    }

    const { description, amount, category, location, notes } = req.body;

    let budget = await Budget.findOne({ tripId: req.params.tripId });
    
    if (!budget) {
      return res.status(404).json({ error: 'Budget not found. Please create a budget first.' });
    }

    // Add expense
    budget.expenses.push({
      description,
      amount,
      category,
      location,
      notes,
      date: new Date()
    });

    // Update spent amount in category
    budget.categories[category].spent += amount;

    await budget.save();

    res.json({
      message: 'Expense added successfully',
      expense: budget.expenses[budget.expenses.length - 1],
      budget
    });
  } catch (error) {
    console.error('Add expense error:', error);
    res.status(500).json({ error: 'Server error while adding expense' });
  }
});

// @route   PUT /api/budget/:tripId/expenses/:expenseId
// @desc    Update an expense
// @access  Private
router.put('/:tripId/expenses/:expenseId', auth, [
  body('description').optional().trim().isLength({ min: 1 }),
  body('amount').optional().isFloat({ min: 0 }),
  body('category').optional().isIn(['accommodation', 'transport', 'activities', 'food', 'shopping', 'misc']),
  body('location').optional().trim(),
  body('notes').optional().trim()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    // Verify trip belongs to user
    const trip = await Trip.findOne({ _id: req.params.tripId, userId: req.user._id });
    if (!trip) {
      return res.status(404).json({ error: 'Trip not found' });
    }

    const budget = await Budget.findOne({ tripId: req.params.tripId });
    
    if (!budget) {
      return res.status(404).json({ error: 'Budget not found' });
    }

    const expense = budget.expenses.id(req.params.expenseId);
    if (!expense) {
      return res.status(404).json({ error: 'Expense not found' });
    }

    // Update category spent amounts
    if (req.body.amount !== undefined || req.body.category !== undefined) {
      const oldCategory = expense.category;
      const oldAmount = expense.amount;
      const newCategory = req.body.category || oldCategory;
      const newAmount = req.body.amount !== undefined ? req.body.amount : oldAmount;

      // Subtract old amount from old category
      budget.categories[oldCategory].spent -= oldAmount;
      
      // Add new amount to new category
      budget.categories[newCategory].spent += newAmount;
    }

    // Update expense fields
    Object.assign(expense, req.body);

    await budget.save();

    res.json({
      message: 'Expense updated successfully',
      expense,
      budget
    });
  } catch (error) {
    console.error('Update expense error:', error);
    res.status(500).json({ error: 'Server error while updating expense' });
  }
});

// @route   DELETE /api/budget/:tripId/expenses/:expenseId
// @desc    Delete an expense
// @access  Private
router.delete('/:tripId/expenses/:expenseId', auth, async (req, res) => {
  try {
    // Verify trip belongs to user
    const trip = await Trip.findOne({ _id: req.params.tripId, userId: req.user._id });
    if (!trip) {
      return res.status(404).json({ error: 'Trip not found' });
    }

    const budget = await Budget.findOne({ tripId: req.params.tripId });
    
    if (!budget) {
      return res.status(404).json({ error: 'Budget not found' });
    }

    const expense = budget.expenses.id(req.params.expenseId);
    if (!expense) {
      return res.status(404).json({ error: 'Expense not found' });
    }

    // Subtract amount from category spent
    budget.categories[expense.category].spent -= expense.amount;

    // Remove expense
    budget.expenses = budget.expenses.filter(exp => exp._id.toString() !== req.params.expenseId);

    await budget.save();

    res.json({
      message: 'Expense deleted successfully',
      budget
    });
  } catch (error) {
    console.error('Delete expense error:', error);
    res.status(500).json({ error: 'Server error while deleting expense' });
  }
});

module.exports = router;

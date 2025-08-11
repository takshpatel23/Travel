const express = require('express');
const { body, validationResult } = require('express-validator');
const Trip = require('../models/Trip');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/trips
// @desc    Get all trips for logged-in user
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const trips = await Trip.find({ userId: req.user._id })
      .sort({ createdAt: -1 });
    
    res.json(trips);
  } catch (error) {
    console.error('Get trips error:', error);
    res.status(500).json({ error: 'Server error while fetching trips' });
  }
});

// @route   GET /api/trips/:id
// @desc    Get specific trip by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const trip = await Trip.findOne({ 
      _id: req.params.id, 
      userId: req.user._id 
    });
    
    if (!trip) {
      return res.status(404).json({ error: 'Trip not found' });
    }
    
    res.json(trip);
  } catch (error) {
    console.error('Get trip error:', error);
    res.status(500).json({ error: 'Server error while fetching trip' });
  }
});

// @route   POST /api/trips
// @desc    Create a new trip
// @access  Private
router.post('/', auth, [
  body('name').trim().isLength({ min: 1 }).withMessage('Trip name is required'),
  body('startDate').isISO8601().withMessage('Valid start date is required'),
  body('endDate').isISO8601().withMessage('Valid end date is required'),
  body('description').optional().trim(),
  body('destinations').optional().isArray(),
  body('travelStyle').optional().isIn(['adventure', 'leisure', 'cultural', 'business', 'family']),
  body('numberOfPeople').optional().isInt({ min: 1 }),
  body('budget').optional().isFloat({ min: 0 })
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      name,
      startDate,
      endDate,
      description,
      destinations,
      travelStyle,
      numberOfPeople,
      budget
    } = req.body;

    // Validate dates
    if (new Date(startDate) >= new Date(endDate)) {
      return res.status(400).json({ error: 'End date must be after start date' });
    }

    const trip = new Trip({
      name,
      userId: req.user._id,
      startDate,
      endDate,
      description,
      destinations: destinations || [],
      travelStyle: travelStyle || 'leisure',
      numberOfPeople: numberOfPeople || 1,
      budget: budget || 0
    });

    await trip.save();
    res.status(201).json(trip);
  } catch (error) {
    console.error('Create trip error:', error);
    res.status(500).json({ error: 'Server error while creating trip' });
  }
});

// @route   PUT /api/trips/:id
// @desc    Update a trip
// @access  Private
router.put('/:id', auth, [
  body('name').optional().trim().isLength({ min: 1 }),
  body('startDate').optional().isISO8601(),
  body('endDate').optional().isISO8601(),
  body('description').optional().trim(),
  body('destinations').optional().isArray(),
  body('travelStyle').optional().isIn(['adventure', 'leisure', 'cultural', 'business', 'family']),
  body('numberOfPeople').optional().isInt({ min: 1 }),
  body('budget').optional().isFloat({ min: 0 }),
  body('status').optional().isIn(['planning', 'active', 'completed', 'cancelled']),
  body('isPublic').optional().isBoolean()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const trip = await Trip.findOne({ 
      _id: req.params.id, 
      userId: req.user._id 
    });
    
    if (!trip) {
      return res.status(404).json({ error: 'Trip not found' });
    }

    // Validate dates if both are provided
    if (req.body.startDate && req.body.endDate) {
      if (new Date(req.body.startDate) >= new Date(req.body.endDate)) {
        return res.status(400).json({ error: 'End date must be after start date' });
      }
    }

    const updatedTrip = await Trip.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    res.json(updatedTrip);
  } catch (error) {
    console.error('Update trip error:', error);
    res.status(500).json({ error: 'Server error while updating trip' });
  }
});

// @route   DELETE /api/trips/:id
// @desc    Delete a trip
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const trip = await Trip.findOne({ 
      _id: req.params.id, 
      userId: req.user._id 
    });
    
    if (!trip) {
      return res.status(404).json({ error: 'Trip not found' });
    }

    await Trip.findByIdAndDelete(req.params.id);
    res.json({ message: 'Trip deleted successfully' });
  } catch (error) {
    console.error('Delete trip error:', error);
    res.status(500).json({ error: 'Server error while deleting trip' });
  }
});

// @route   GET /api/trips/public/:id
// @desc    Get public trip (for sharing)
// @access  Public
router.get('/public/:id', async (req, res) => {
  try {
    const trip = await Trip.findOne({ 
      _id: req.params.id, 
      isPublic: true 
    });
    
    if (!trip) {
      return res.status(404).json({ error: 'Public trip not found' });
    }
    
    res.json(trip);
  } catch (error) {
    console.error('Get public trip error:', error);
    res.status(500).json({ error: 'Server error while fetching public trip' });
  }
});
router.get('/:id', async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);
    res.json(trip);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});
router.put('/:id', async (req, res) => {
  try {
    const trip = await Trip.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(trip);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;

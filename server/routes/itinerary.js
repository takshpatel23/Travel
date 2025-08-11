const express = require('express');
const { body, validationResult } = require('express-validator');
const Itinerary = require('../models/Itinerary');
const Trip = require('../models/Trip');
const auth = require('../middleware/auth');
const aiItineraryGenerator = require('../services/aiItinerary');

const router = express.Router();

// @route   POST /api/itinerary/generate
// @desc    Generate AI itinerary for a trip
// @access  Private
router.post('/generate', auth, [
  body('tripId').isMongoId().withMessage('Valid trip ID is required'),
  body('cities').isArray({ min: 1 }).withMessage('At least one city is required'),
  body('budget').isFloat({ min: 0 }).withMessage('Valid budget is required'),
  body('travelStyle').isIn(['adventure', 'leisure', 'cultural']).withMessage('Valid travel style is required'),
  body('numberOfPeople').isInt({ min: 1 }).withMessage('Valid number of people is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { tripId, cities, budget, travelStyle, numberOfPeople } = req.body;

    // Verify trip belongs to user
    const trip = await Trip.findOne({ _id: tripId, userId: req.user._id });
    if (!trip) {
      return res.status(404).json({ error: 'Trip not found' });
    }

    // Generate AI itinerary
    const tripData = {
      tripName: trip.name,
      cities,
      startDate: trip.startDate,
      endDate: trip.endDate,
      budget,
      travelStyle,
      numberOfPeople
    };

    const aiItinerary = aiItineraryGenerator.generateItinerary(tripData);

    // Save or update itinerary in database
    let itinerary = await Itinerary.findOne({ tripId });
    
    if (itinerary) {
      // Update existing itinerary
      itinerary.days = aiItinerary.days;
      itinerary.totalCost = aiItinerary.totalCost;
    } else {
      // Create new itinerary
      itinerary = new Itinerary({
        tripId,
        days: aiItinerary.days,
        totalCost: aiItinerary.totalCost
      });
    }

    await itinerary.save();

    res.json({
      message: 'Itinerary generated successfully',
      itinerary,
      aiGenerated: true
    });
  } catch (error) {
    console.error('Generate itinerary error:', error);
    res.status(500).json({ error: 'Server error while generating itinerary' });
  }
});

// @route   GET /api/itinerary/:tripId
// @desc    Get itinerary for a specific trip
// @access  Private
router.get('/:tripId', auth, async (req, res) => {
  try {
    // Verify trip belongs to user
    const trip = await Trip.findOne({ _id: req.params.tripId, userId: req.user._id });
    if (!trip) {
      return res.status(404).json({ error: 'Trip not found' });
    }

    const itinerary = await Itinerary.findOne({ tripId: req.params.tripId });
    
    if (!itinerary) {
      return res.status(404).json({ error: 'Itinerary not found' });
    }

    res.json(itinerary);
  } catch (error) {
    console.error('Get itinerary error:', error);
    res.status(500).json({ error: 'Server error while fetching itinerary' });
  }
});

// @route   PUT /api/itinerary/:tripId
// @desc    Update itinerary manually
// @access  Private
router.put('/:tripId', auth, [
  body('days').isArray().withMessage('Days must be an array'),
  body('totalCost').isFloat({ min: 0 }).withMessage('Valid total cost is required')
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

    const { days, totalCost } = req.body;

    let itinerary = await Itinerary.findOne({ tripId: req.params.tripId });
    
    if (itinerary) {
      // Update existing itinerary
      itinerary.days = days;
      itinerary.totalCost = totalCost;
    } else {
      // Create new itinerary
      itinerary = new Itinerary({
        tripId: req.params.tripId,
        days,
        totalCost
      });
    }

    await itinerary.save();

    res.json({
      message: 'Itinerary updated successfully',
      itinerary
    });
  } catch (error) {
    console.error('Update itinerary error:', error);
    res.status(500).json({ error: 'Server error while updating itinerary' });
  }
});

// @route   POST /api/itinerary/:tripId/days
// @desc    Add a new day to itinerary
// @access  Private
router.post('/:tripId/days', auth, [
  body('day').isInt({ min: 1 }).withMessage('Valid day number is required'),
  body('city').trim().isLength({ min: 1 }).withMessage('City is required'),
  body('country').trim().isLength({ min: 1 }).withMessage('Country is required'),
  body('activities').isArray().withMessage('Activities must be an array')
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

    const { day, city, country, activities } = req.body;

    let itinerary = await Itinerary.findOne({ tripId: req.params.tripId });
    
    if (!itinerary) {
      return res.status(404).json({ error: 'Itinerary not found' });
    }

    // Check if day already exists
    const existingDayIndex = itinerary.days.findIndex(d => d.day === day);
    
    if (existingDayIndex !== -1) {
      // Update existing day
      itinerary.days[existingDayIndex] = {
        day,
        city,
        country,
        activities,
        date: new Date(),
        accommodation: {},
        transport: {}
      };
    } else {
      // Add new day
      itinerary.days.push({
        day,
        city,
        country,
        activities,
        date: new Date(),
        accommodation: {},
        transport: {}
      });
    }

    // Recalculate total cost
    itinerary.totalCost = itinerary.days.reduce((total, day) => {
      const dayCost = day.activities.reduce((sum, activity) => sum + (activity.estimatedCost || 0), 0);
      return total + dayCost + (day.accommodation?.cost || 0) + (day.transport?.cost || 0);
    }, 0);

    await itinerary.save();

    res.json({
      message: 'Day added/updated successfully',
      itinerary
    });
  } catch (error) {
    console.error('Add day error:', error);
    res.status(500).json({ error: 'Server error while adding day' });
  }
});

// @route   DELETE /api/itinerary/:tripId/days/:dayNumber
// @desc    Remove a day from itinerary
// @access  Private
router.delete('/:tripId/days/:dayNumber', auth, async (req, res) => {
  try {
    // Verify trip belongs to user
    const trip = await Trip.findOne({ _id: req.params.tripId, userId: req.user._id });
    if (!trip) {
      return res.status(404).json({ error: 'Trip not found' });
    }

    const itinerary = await Itinerary.findOne({ tripId: req.params.tripId });
    
    if (!itinerary) {
      return res.status(404).json({ error: 'Itinerary not found' });
    }

    const dayNumber = parseInt(req.params.dayNumber);
    itinerary.days = itinerary.days.filter(day => day.day !== dayNumber);

    // Recalculate total cost
    itinerary.totalCost = itinerary.days.reduce((total, day) => {
      const dayCost = day.activities.reduce((sum, activity) => sum + (activity.estimatedCost || 0), 0);
      return total + dayCost + (day.accommodation?.cost || 0) + (day.transport?.cost || 0);
    }, 0);

    await itinerary.save();

    res.json({
      message: 'Day removed successfully',
      itinerary
    });
  } catch (error) {
    console.error('Remove day error:', error);
    res.status(500).json({ error: 'Server error while removing day' });
  }
});

module.exports = router;

const express = require('express');
const { query, validationResult } = require('express-validator');
const aiItineraryGenerator = require('../services/aiItinerary');

const router = express.Router();

// @route   GET /api/search/cities
// @desc    Search cities by query
// @access  Public
router.get('/cities', [
  query('q').trim().isLength({ min: 1 }).withMessage('Search query is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { q } = req.query;
    const results = aiItineraryGenerator.searchCities(q);

    res.json({
      query: q,
      results,
      total: results.length
    });
  } catch (error) {
    console.error('City search error:', error);
    res.status(500).json({ error: 'Server error while searching cities' });
  }
});

// @route   GET /api/search/activities
// @desc    Search activities with filters
// @access  Public
router.get('/activities', [
  query('type').optional().isIn(['sightseeing', 'food', 'adventure', 'culture', 'shopping', 'transport', 'accommodation']),
  query('maxCost').optional().isFloat({ min: 0 }),
  query('maxDuration').optional().isInt({ min: 1 })
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const filters = {};
    if (req.query.type) filters.type = req.query.type;
    if (req.query.maxCost) filters.maxCost = parseFloat(req.query.maxCost);
    if (req.query.maxDuration) filters.maxDuration = parseInt(req.query.maxDuration);

    const results = aiItineraryGenerator.searchActivities(filters);

    res.json({
      filters,
      results,
      total: results.length
    });
  } catch (error) {
    console.error('Activity search error:', error);
    res.status(500).json({ error: 'Server error while searching activities' });
  }
});

// @route   GET /api/search/popular-cities
// @desc    Get popular cities
// @access  Public
router.get('/popular-cities', async (req, res) => {
  try {
    const popularCities = [
      { city: 'Paris', country: 'France', costIndex: 'high', popularity: 'very high' },
      { city: 'Tokyo', country: 'Japan', costIndex: 'high', popularity: 'very high' },
      { city: 'New York', country: 'USA', costIndex: 'very high', popularity: 'very high' },
      { city: 'Bangkok', country: 'Thailand', costIndex: 'medium', popularity: 'high' },
      { city: 'Barcelona', country: 'Spain', costIndex: 'medium', popularity: 'high' },
      { city: 'Sydney', country: 'Australia', costIndex: 'high', popularity: 'high' },
      { city: 'Cape Town', country: 'South Africa', costIndex: 'medium', popularity: 'medium' },
      { city: 'Istanbul', country: 'Turkey', costIndex: 'medium', popularity: 'high' }
    ];

    res.json({
      popularCities,
      total: popularCities.length
    });
  } catch (error) {
    console.error('Popular cities error:', error);
    res.status(500).json({ error: 'Server error while fetching popular cities' });
  }
});

// @route   GET /api/search/activity-types
// @desc    Get all activity types
// @access  Public
router.get('/activity-types', async (req, res) => {
  try {
    const activityTypes = [
      { type: 'sightseeing', name: 'Sightseeing', description: 'Visit famous landmarks and attractions' },
      { type: 'food', name: 'Food & Dining', description: 'Local cuisine and restaurant experiences' },
      { type: 'adventure', name: 'Adventure', description: 'Thrilling outdoor activities and sports' },
      { type: 'culture', name: 'Cultural', description: 'Museums, art galleries, and historical sites' },
      { type: 'shopping', name: 'Shopping', description: 'Retail therapy and local markets' },
      { type: 'transport', name: 'Transport', description: 'Getting around the city' },
      { type: 'accommodation', name: 'Accommodation', description: 'Where to stay' }
    ];

    res.json({
      activityTypes,
      total: activityTypes.length
    });
  } catch (error) {
    console.error('Activity types error:', error);
    res.status(500).json({ error: 'Server error while fetching activity types' });
  }
});

module.exports = router;

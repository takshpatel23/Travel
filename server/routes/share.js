const express = require('express');
const Trip = require('../models/Trip');
const Itinerary = require('../models/Itinerary');
const Budget = require('../models/Budget');

const router = express.Router();

// @route   GET /api/share/:tripId
// @desc    Get public read-only itinerary view
// @access  Public
router.get('/:tripId', async (req, res) => {
  try {
    const trip = await Trip.findOne({ 
      _id: req.params.tripId, 
      isPublic: true 
    });
    
    if (!trip) {
      return res.status(404).json({ error: 'Public trip not found' });
    }

    // Get itinerary and budget
    const [itinerary, budget] = await Promise.all([
      Itinerary.findOne({ tripId: req.params.tripId }),
      Budget.findOne({ tripId: req.params.tripId })
    ]);

    const shareData = {
      trip: {
        id: trip._id,
        name: trip.name,
        startDate: trip.startDate,
        endDate: trip.endDate,
        description: trip.description,
        coverPhoto: trip.coverPhoto,
        destinations: trip.destinations,
        travelStyle: trip.travelStyle,
        numberOfPeople: trip.numberOfPeople
      },
      itinerary: itinerary ? {
        totalDays: itinerary.days.length,
        totalCost: itinerary.totalCost,
        days: itinerary.days.map(day => ({
          day: day.day,
          city: day.city,
          country: day.country,
          activities: day.activities.map(activity => ({
            name: activity.name,
            description: activity.description,
            type: activity.type,
            startTime: activity.startTime,
            endTime: activity.endTime,
            duration: activity.duration,
            estimatedCost: activity.estimatedCost,
            location: activity.location
          })),
          accommodation: day.accommodation,
          transport: day.transport
        }))
      } : null,
      budget: budget ? {
        totalBudget: budget.totalBudget,
        totalSpent: budget.calculateTotalSpent(),
        remaining: budget.calculateRemaining(),
        categories: budget.categories,
        currency: budget.currency
      } : null,
      shareUrl: `${req.protocol}://${req.get('host')}/api/share/${req.params.tripId}`,
      shareDate: new Date().toISOString()
    };

    res.json(shareData);
  } catch (error) {
    console.error('Share trip error:', error);
    res.status(500).json({ error: 'Server error while sharing trip' });
  }
});

// @route   GET /api/share/:tripId/embed
// @desc    Get embeddable trip data for iframes
// @access  Public
router.get('/:tripId/embed', async (req, res) => {
  try {
    const trip = await Trip.findOne({ 
      _id: req.params.tripId, 
      isPublic: true 
    });
    
    if (!trip) {
      return res.status(404).json({ error: 'Public trip not found' });
    }

    const itinerary = await Itinerary.findOne({ tripId: req.params.tripId });

    const embedData = {
      tripName: trip.name,
      startDate: trip.startDate,
      endDate: trip.endDate,
      destinations: trip.destinations.map(dest => dest.city).join(', '),
      totalDays: itinerary ? itinerary.days.length : 0,
      totalCost: itinerary ? itinerary.totalCost : 0,
      coverPhoto: trip.coverPhoto,
      embedUrl: `${req.protocol}://${req.get('host')}/api/share/${req.params.tripId}/embed`
    };

    res.json(embedData);
  } catch (error) {
    console.error('Embed trip error:', error);
    res.status(500).json({ error: 'Server error while embedding trip' });
  }
});

// @route   GET /api/share/:tripId/social
// @desc    Get social media sharing data
// @access  Public
router.get('/:tripId/social', async (req, res) => {
  try {
    const trip = await Trip.findOne({ 
      _id: req.params.tripId, 
      isPublic: true 
    });
    
    if (!trip) {
      return res.status(404).json({ error: 'Public trip not found' });
    }

    const itinerary = await Itinerary.findOne({ tripId: req.params.tripId });

    const socialData = {
      title: `Check out my trip: ${trip.name}`,
      description: trip.description || `Amazing ${trip.travelStyle} trip to ${trip.destinations.map(d => d.city).join(', ')}`,
      image: trip.coverPhoto || 'https://via.placeholder.com/1200x630/1e40af/ffffff?text=GlobeTrotter',
      url: `${req.protocol}://${req.get('host')}/api/share/${req.params.tripId}`,
      tripName: trip.name,
      destinations: trip.destinations.map(dest => dest.city).join(', '),
      totalDays: itinerary ? itinerary.days.length : 0,
      totalCost: itinerary ? itinerary.totalCost : 0,
      travelStyle: trip.travelStyle
    };

    res.json(socialData);
  } catch (error) {
    console.error('Social share error:', error);
    res.status(500).json({ error: 'Server error while getting social data' });
  }
});

// @route   POST /api/share/:tripId/toggle-public
// @desc    Toggle trip public/private status
// @access  Private (requires auth middleware)
router.post('/:tripId/toggle-public', async (req, res) => {
  try {
    // Note: This should be protected with auth middleware in production
    // For now, allowing public access for demo purposes
    
    const trip = await Trip.findById(req.params.tripId);
    
    if (!trip) {
      return res.status(404).json({ error: 'Trip not found' });
    }

    trip.isPublic = !trip.isPublic;
    await trip.save();

    res.json({
      message: `Trip is now ${trip.isPublic ? 'public' : 'private'}`,
      isPublic: trip.isPublic,
      shareUrl: trip.isPublic ? `${req.protocol}://${req.get('host')}/api/share/${req.params.tripId}` : null
    });
  } catch (error) {
    console.error('Toggle public error:', error);
    res.status(500).json({ error: 'Server error while toggling public status' });
  }
});

// @route   GET /api/share/:tripId/qr
// @desc    Generate QR code data for trip sharing
// @access  Public
router.get('/:tripId/qr', async (req, res) => {
  try {
    const trip = await Trip.findOne({ 
      _id: req.params.tripId, 
      isPublic: true 
    });
    
    if (!trip) {
      return res.status(404).json({ error: 'Public trip not found' });
    }

    const qrData = {
      url: `${req.protocol}://${req.get('host')}/api/share/${req.params.tripId}`,
      tripName: trip.name,
      destinations: trip.destinations.map(dest => dest.city).join(', '),
      generatedAt: new Date().toISOString()
    };

    res.json(qrData);
  } catch (error) {
    console.error('QR code error:', error);
    res.status(500).json({ error: 'Server error while generating QR data' });
  }
});

module.exports = router;

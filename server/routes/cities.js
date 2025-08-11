const express = require('express');
const router = express.Router();
const City = require('../models/City');

// Public endpoint to get city by name
router.get('/:name', async (req, res) => {
  try {
    const city = await City.findOne({ name: req.params.name });
    if (!city) return res.status(404).json({ error: 'City not found' });
    res.json(city);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;

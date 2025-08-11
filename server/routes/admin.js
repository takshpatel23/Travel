// const express = require('express');
// const router = express.Router();
// const auth = require('../middleware/auth');
// const admin = require('../middleware/admin');
// const City = require('../models/City');

// // Get all cities
// router.get('/cities', auth, admin, async (req, res) => {
//   try {
//     const cities = await City.find();
//     res.json(cities);
//   } catch (err) {
//     res.status(500).json({ error: 'Server error' });
//   }
// });

// // Create a new city
// router.post('/cities', auth, admin, async (req, res) => {
//   try {
//     const city = new City(req.body);
//     await city.save();
//     res.status(201).json(city);
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// });

// // Update a city by ID
// router.put('/cities/:id', auth, admin, async (req, res) => {
//   try {
//     const city = await City.findByIdAndUpdate(req.params.id, req.body, {
//       new: true,
//       runValidators: true,
//     });
//     if (!city) return res.status(404).json({ error: 'City not found' });
//     res.json(city);
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// });

// // Delete a city by ID
// router.delete('/cities/:id', auth, admin, async (req, res) => {
//   try {
//     const city = await City.findByIdAndDelete(req.params.id);
//     if (!city) return res.status(404).json({ error: 'City not found' });
//     res.json({ message: 'City deleted' });
//   } catch (err) {
//     res.status(500).json({ error: 'Server error' });
//   }
// });

// module.exports = router;


const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const City = require('../models/City');

// Create a new city - Admin only
router.post('/cities', auth, admin, async (req, res) => {
  try {
    const city = new City(req.body);
    await city.save();
    res.status(201).json(city);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;


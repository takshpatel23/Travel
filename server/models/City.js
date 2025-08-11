const mongoose = require('mongoose');

const placeSchema = new mongoose.Schema({
  name: String,
  description: String,
  image: String,
});

const citySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  history: String,
  places: [placeSchema],
});

module.exports = mongoose.model('City', citySchema);


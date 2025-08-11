const mongoose = require('mongoose');
const City = require('./models/City'); // Adjust path as needed

const mongoUri = 'mongodb://localhost:27017/taksh_travel'; // your DB URI

async function insertCity() {
  try {
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    // Optional: ensure indexes created
    await City.init();

    const cityData = {
      name: 'Mumbai',
      history: 'Mumbai is the financial capital of India.',
      places: [
        {
          name: 'Gateway of India',
          description: 'Historic monument and tourist attraction.',
          image: 'https://example.com/gateway.jpg',
        },
        {
          name: 'Marine Drive',
          description: 'Scenic boulevard along the coast.',
          image: 'https://example.com/marinedrive.jpg',
        },
      ],
    };

    // Check if city already exists to avoid duplicate error
    const exists = await City.findOne({ name: cityData.name });
    if (!exists) {
      const city = new City(cityData);
      await city.save();
      console.log('City inserted successfully!');
    } else {
      console.log('City already exists in database.');
    }

    mongoose.disconnect();
  } catch (err) {
    console.error('Error inserting city:', err);
    mongoose.disconnect();
  }
}

insertCity();

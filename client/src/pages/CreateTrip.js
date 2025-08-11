import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTrip } from '../contexts/TripContext';
import { motion } from 'framer-motion';
import {
  Plane,
  Calendar,
  MapPin,
  Users,
  DollarSign,
  Camera,
  Sparkles,
  ArrowLeft
} from 'lucide-react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";

const CreateTrip = () => {
  const navigate = useNavigate();
  const { createTrip, generateItinerary } = useTrip();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [showAIForm, setShowAIForm] = useState(false);

  const [tripData, setTripData] = useState({
    name: '',
    startDate: null,
    endDate: null,
    description: '',
    travelStyle: 'leisure',
    numberOfPeople: 1,
    budget: 0,
    destinations: []
  });

  const [aiData, setAiData] = useState({
    cities: [''],
    budget: 0,
    travelStyle: 'leisure',
    numberOfPeople: 1
  });

  const [newDestination, setNewDestination] = useState({
    city: '',
    country: '',
    arrivalDate: null,
    departureDate: null
  });

  const handleTripDataChange = (field, value) => {
    setTripData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAIDataChange = (field, value) => {
    setAiData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addDestination = () => {
    if (newDestination.city && newDestination.country) {
      setTripData(prev => ({
        ...prev,
        destinations: [...prev.destinations, { ...newDestination }]
      }));
      setNewDestination({
        city: '',
        country: '',
        arrivalDate: null,
        departureDate: null
      });
    }
  };

  const removeDestination = (index) => {
    setTripData(prev => ({
      ...prev,
      destinations: prev.destinations.filter((_, i) => i !== index)
    }));
  };

  const addAICity = () => {
    setAiData(prev => ({
      ...prev,
      cities: [...prev.cities, '']
    }));
  };

  const removeAICity = (index) => {
    setAiData(prev => ({
      ...prev,
      cities: prev.cities.filter((_, i) => i !== index)
    }));
  };

  const updateAICity = (index, value) => {
    setAiData(prev => ({
      ...prev,
      cities: prev.cities.map((city, i) => i === index ? value : city)
    }));
  };

  const handleCreateTrip = async () => {
    if (!tripData.name || !tripData.startDate || !tripData.endDate) {
      alert('Please fill in all required fields');
      return;
    }

    setLoading(true);
    const result = await createTrip(tripData);
    
    if (result.success) {
      navigate(`/trip/${result.trip._id}`);
    }
    
    setLoading(false);
  };

  const handleGenerateAIItinerary = async () => {
    if (!aiData.cities[0] || !aiData.budget) {
      alert('Please fill in all required fields');
      return;
    }

    setLoading(true);
    
    // First create the trip
    const tripResult = await createTrip({
      name: `AI Generated Trip to ${aiData.cities.join(', ')}`,
      startDate: new Date(),
      endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
      description: 'AI-generated itinerary',
      travelStyle: aiData.travelStyle,
      numberOfPeople: aiData.numberOfPeople,
      budget: aiData.budget,
      destinations: aiData.cities.map(city => ({ city, country: 'TBD' }))
    });

    if (tripResult.success) {
      // Generate AI itinerary
      const itineraryResult = await generateItinerary(tripResult.trip._id, {
        cities: aiData.cities.filter(city => city.trim()),
        budget: aiData.budget,
        travelStyle: aiData.travelStyle,
        numberOfPeople: aiData.numberOfPeople
      });

      if (itineraryResult.success) {
        navigate(`/trip/${tripResult.trip._id}`);
      }
    }
    
    setLoading(false);
  };

  const travelStyles = [
    { value: 'adventure', label: 'Adventure', icon: '🏔️' },
    { value: 'leisure', label: 'Leisure', icon: '🏖️' },
    { value: 'cultural', label: 'Cultural', icon: '🏛️' },
    { value: 'business', label: 'Business', icon: '💼' },
    { value: 'family', label: 'Family', icon: '👨‍👩‍👧‍👦' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center mb-4">
            <button
              onClick={() => navigate(-1)}
              className="mr-4 p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-4xl font-bold text-gray-900">Plan Your Adventure</h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Create a new trip and let our AI help you plan the perfect itinerary
          </p>
        </motion.div>

        {/* Toggle Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex justify-center mb-8"
        >
          <div className="bg-white rounded-lg p-1 shadow-travel">
            <button
              onClick={() => setShowAIForm(false)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                !showAIForm
                  ? 'bg-primary-600 text-white shadow-lg'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Plane className="w-5 h-5 inline mr-2" />
              Manual Planning
            </button>
            <button
              onClick={() => setShowAIForm(true)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                showAIForm
                  ? 'bg-travel-600 text-white shadow-lg'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Sparkles className="w-5 h-5 inline mr-2" />
              AI Planning
            </button>
          </div>
        </motion.div>

        {!showAIForm ? (
          /* Manual Trip Creation */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="card"
          >
            <div className="card-header">
              <h2 className="text-2xl font-bold text-gray-900">Trip Details</h2>
            </div>
            <div className="card-body space-y-6">
              {/* Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Trip Name *
                  </label>
                  <input
                    type="text"
                    value={tripData.name}
                    onChange={(e) => handleTripDataChange('name', e.target.value)}
                    className="input-field"
                    placeholder="e.g., European Adventure 2024"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Travel Style
                  </label>
                  <select
                    value={tripData.travelStyle}
                    onChange={(e) => handleTripDataChange('travelStyle', e.target.value)}
                    className="input-field"
                  >
                    {travelStyles.map(style => (
                      <option key={style.value} value={style.value}>
                        {style.icon} {style.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Date *
                  </label>
                  <DatePicker
                    selected={tripData.startDate}
                    onChange={(date) => handleTripDataChange('startDate', date)}
                    className="input-field"
                    placeholderText="Select start date"
                    minDate={new Date()}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Date *
                  </label>
                  <DatePicker
                    selected={tripData.endDate}
                    onChange={(date) => handleTripDataChange('endDate', date)}
                    className="input-field"
                    placeholderText="Select end date"
                    minDate={tripData.startDate || new Date()}
                  />
                </div>
              </div>

              {/* Group & Budget */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Number of People
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={tripData.numberOfPeople}
                    onChange={(e) => handleTripDataChange('numberOfPeople', parseInt(e.target.value))}
                    className="input-field"
                    placeholder="1"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Total Budget
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={tripData.budget}
                    onChange={(e) => handleTripDataChange('budget', parseFloat(e.target.value))}
                    className="input-field"
                    placeholder="0.00"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={tripData.description}
                  onChange={(e) => handleTripDataChange('description', e.target.value)}
                  className="input-field"
                  rows="3"
                  placeholder="Tell us about your dream trip..."
                />
              </div>

              {/* Destinations */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Destinations
                </label>
                <div className="space-y-3">
                  {tripData.destinations.map((dest, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <MapPin className="w-5 h-5 text-gray-400" />
                      <span className="flex-1">
                        <strong>{dest.city}</strong>, {dest.country}
                      </span>
                      <button
                        onClick={() => removeDestination(index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={newDestination.city}
                      onChange={(e) => setNewDestination(prev => ({ ...prev, city: e.target.value }))}
                      className="input-field"
                      placeholder="City"
                    />
                    <input
                      type="text"
                      value={newDestination.country}
                      onChange={(e) => setNewDestination(prev => ({ ...prev, country: e.target.value }))}
                      className="input-field"
                      placeholder="Country"
                    />
                  </div>
                  <button
                    onClick={addDestination}
                    className="btn-secondary text-sm"
                  >
                    <MapPin className="w-4 h-4 mr-2" />
                    Add Destination
                  </button>
                </div>
              </div>
            </div>

            <div className="card-footer text-center">
              <button
                onClick={handleCreateTrip}
                disabled={loading}
                className="btn-primary text-lg px-8 py-3 disabled:opacity-50"
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="spinner mr-2"></div>
                    Creating Trip...
                  </div>
                ) : (
                  <>
                    <Plane className="w-5 h-5 mr-2" />
                    Create Trip
                  </>
                )}
              </button>
            </div>
          </motion.div>
        ) : (
          /* AI Trip Planning */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="card"
          >
            <div className="card-header">
              <h2 className="text-2xl font-bold text-gray-900">AI-Powered Trip Planning</h2>
              <p className="text-gray-600">Let our AI create the perfect itinerary for you</p>
            </div>
            <div className="card-body space-y-6">
              {/* Cities */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cities to Visit *
                </label>
                <div className="space-y-3">
                  {aiData.cities.map((city, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => updateAICity(index, e.target.value)}
                        className="input-field"
                        placeholder={`City ${index + 1}`}
                      />
                      {aiData.cities.length > 1 && (
                        <button
                          onClick={() => removeAICity(index)}
                          className="text-red-600 hover:text-red-800 p-2"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    onClick={addAICity}
                    className="btn-secondary text-sm"
                  >
                    <MapPin className="w-4 h-4 mr-2" />
                    Add Another City
                  </button>
                </div>
              </div>

              {/* AI Preferences */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Travel Style
                  </label>
                  <select
                    value={aiData.travelStyle}
                    onChange={(e) => handleAIDataChange('travelStyle', e.target.value)}
                    className="input-field"
                  >
                    {travelStyles.map(style => (
                      <option key={style.value} value={style.value}>
                        {style.icon} {style.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Number of People
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={aiData.numberOfPeople}
                    onChange={(e) => handleAIDataChange('numberOfPeople', parseInt(e.target.value))}
                    className="input-field"
                    placeholder="1"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Total Budget
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={aiData.budget}
                    onChange={(e) => handleAIDataChange('budget', parseFloat(e.target.value))}
                    className="input-field"
                    placeholder="0.00"
                  />
                </div>
              </div>

              {/* AI Info */}
              <div className="bg-gradient-to-r from-travel-50 to-primary-50 p-4 rounded-lg border border-travel-200">
                <div className="flex items-start space-x-3">
                  <Sparkles className="w-6 h-6 text-travel-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-travel-800 mb-2">How AI Planning Works</h3>
                    <ul className="text-sm text-travel-700 space-y-1">
                      <li>• Analyzes your preferences and budget</li>
                      <li>• Creates day-by-day itineraries</li>
                      <li>• Suggests activities based on travel style</li>
                      <li>• Optimizes for cost and time efficiency</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="card-footer text-center">
              <button
                onClick={handleGenerateAIItinerary}
                disabled={loading}
                className="btn-success text-lg px-8 py-3 disabled:opacity-50"
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="spinner mr-2"></div>
                    Generating Itinerary...
                  </div>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Generate AI Itinerary
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default CreateTrip;

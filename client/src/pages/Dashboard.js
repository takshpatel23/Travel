import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTrip } from '../contexts/TripContext';
import { motion } from 'framer-motion';
import { IndianRupee } from 'lucide-react';
import {
  Plus,
  MapPin,
  Calendar,
  DollarSign,
  Globe,
  TrendingUp,
  Star,
  ArrowRight,
  Plane,
  Hotel,
  Camera,
  Compass
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const { trips, fetchTrips, loading } = useTrip();
  const [stats, setStats] = useState({
    totalTrips: 0,
    upcomingTrips: 0,
    totalBudget: 0,
    completedTrips: 0
  });

  useEffect(() => {
    fetchTrips();
  }, [fetchTrips]);

  useEffect(() => {
    if (trips.length > 0) {
      const now = new Date();
      const upcoming = trips.filter(trip => new Date(trip.startDate) > now);
      const completed = trips.filter(trip => trip.status === 'completed');
      const totalBudget = trips.reduce((sum, trip) => sum + (trip.budget || 0), 0);

      setStats({
        totalTrips: trips.length,
        upcomingTrips: upcoming.length,
        totalBudget,
        completedTrips: completed.length
      });
    }
  }, [trips]);

  const upcomingTrips = trips
    .filter(trip => new Date(trip.startDate) > new Date())
    .sort((a, b) => new Date(a.startDate) - new Date(b.startDate))
    .slice(0, 3);

  const recommendedCities = [
    { name: 'Paris', country: 'France', image: 'https://images.unsplash.com/photo-1502602898535-0c2d26c64671?w=400&h=300&fit=crop', rating: 4.8, cost: 'High' },
    { name: 'Tokyo', country: 'Japan', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=300&fit=crop', rating: 4.9, cost: 'High' },
    { name: 'Bangkok', country: 'Thailand', image: 'https://images.unsplash.com/photo-1508009603885-50cf7c079365?w=400&h=300&fit=crop', rating: 4.6, cost: 'Medium' },
    { name: 'Barcelona', country: 'Spain', image: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=400&h=300&fit=crop', rating: 4.7, cost: 'Medium' }
  ];

  const quickActions = [
    { name: 'Plan New Trip', icon: Plus, path: '/create-trip', color: 'from-travel-500 to-travel-600' },
    { name: 'Search Cities', icon: MapPin, path: '/search/cities', color: 'from-primary-500 to-primary-600' },
    { name: 'Find Activities', icon: Compass, path: '/search/activities', color: 'from-ocean-500 to-ocean-600' },
    { name: 'View Budgets', icon: IndianRupee, path: '/my-trips', color: 'from-yellow-500 to-yellow-600' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome back, <span className="text-gradient">{user?.name}</span>! ✈️
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ready to plan your next adventure? Discover new destinations, create amazing itineraries, and make your travel dreams come true.
          </p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          <motion.div variants={itemVariants} className="card">
            <div className="card-body text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">{stats.totalTrips}</h3>
              <p className="text-gray-600">Total Trips</p>
            </div>
          </motion.div> 

          <motion.div variants={itemVariants} className="card">
            <div className="card-body text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-travel-500 to-travel-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">{stats.upcomingTrips}</h3>
              <p className="text-gray-600">Upcoming Trips</p>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="card">
            <div className="card-body text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-ocean-500 to-ocean-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                <IndianRupee className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">₹{stats.totalBudget.toLocaleString()}</h3>
              <p className="text-gray-600">Total Budget</p>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="card">
            <div className="card-body text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Star className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">{stats.completedTrips}</h3>
              <p className="text-gray-600">Completed Trips</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.name}
                  to={action.path}
                  className="card hover:shadow-travel-lg transition-all duration-200 hover:-translate-y-1 cursor-pointer group"
                >
                  <div className="card-body text-center">
                    <div className={`w-12 h-12 bg-gradient-to-r ${action.color} rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                      {action.name}
                    </h3>
                  </div>
                </Link>
              );
            })}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upcoming Trips */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Upcoming Trips</h2>
              <Link
                to="/my-trips"
                className="text-primary-600 hover:text-primary-700 font-medium flex items-center space-x-1"
              >
                <span>View All</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {loading ? (
              <div className="card">
                <div className="card-body text-center py-8">
                  <div className="spinner mx-auto mb-4"></div>
                  <p className="text-gray-500">Loading trips...</p>
                </div>
              </div>
            ) : upcomingTrips.length > 0 ? (
              <div className="space-y-4">
                {upcomingTrips.map((trip) => (
                  <div key={trip._id} className="card hover:shadow-travel transition-shadow duration-200">
                    <div className="card-body">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-gray-900">{trip.name}</h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                            <span className="flex items-center space-x-1">
                              <MapPin className="w-4 h-4" />
                              <span>{trip.destinations?.[0]?.city || 'TBD'}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <Calendar className="w-4 h-4" />
                              <span>{new Date(trip.startDate).toLocaleDateString()}</span>
                            </span>
                          </div>
                        </div>
                        <Link
                          to={`/trip/${trip._id}`}
                          className="btn-primary text-sm"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="card">
                <div className="card-body text-center py-8">
                  <Plane className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No upcoming trips</h3>
                  <p className="text-gray-500 mb-4">Start planning your next adventure!</p>
                  <Link to="/create-trip" className="btn-primary">
                    Plan Your First Trip
                  </Link>
                </div>
              </div>
            )}
          </motion.div>

          {/* Recommended Cities */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Recommended Cities</h2>
              <Link
                to="/search/cities"
                className="text-primary-600 hover:text-primary-700 font-medium flex items-center space-x-1"
              >
                <span>Explore More</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-4">
              {recommendedCities.map((city, index) => (
                <div key={city.name} className="card hover:shadow-travel transition-shadow duration-200">
                  <div className="card-body">
                    <div className="flex items-center space-x-4">
                      <img
                        src={city.image}
                        alt={city.name}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{city.name}</h3>
                        <p className="text-sm text-gray-600">{city.country}</p>
                        <div className="flex items-center space-x-4 mt-1">
                          <span className="flex items-center space-x-1 text-sm">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            <span className="text-gray-700">{city.rating}</span>
                          </span>
                          <span className={`text-sm px-2 py-1 rounded-full ${
                            city.cost === 'High' ? 'bg-red-100 text-red-800' :
                            city.cost === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {city.cost} Cost
                          </span>
                        </div>
                      </div>
                      <Link
                        to={`/search/cities?q=${city.name}`}
                        className="btn-secondary text-sm"
                      >
                        Explore
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Travel Inspiration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12"
        >
          <div className="card bg-gradient-to-r from-primary-50 to-travel-50 border-primary-200">
            <div className="card-body text-center py-12">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-600 to-travel-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Camera className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Ready for Your Next Adventure?
              </h2>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Discover amazing destinations, create personalized itineraries, and make memories that last a lifetime. 
                Start planning your dream trip today!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/create-trip" className="btn-primary text-lg px-8 py-3">
                  <Plus className="w-5 h-5 mr-2" />
                  Plan New Trip
                </Link>
                <Link to="/search/cities" className="btn-secondary text-lg px-8 py-3">
                  <MapPin className="w-5 h-5 mr-2" />
                  Explore Destinations
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;

import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const TripContext = createContext();

export const useTrip = () => {
  const context = useContext(TripContext);
  if (!context) {
    throw new Error('useTrip must be used within a TripProvider');
  }
  return context;
};

export const TripProvider = ({ children }) => {
  const [trips, setTrips] = useState([]);
  const [currentTrip, setCurrentTrip] = useState(null);
  const [itineraries, setItineraries] = useState({});
  const [budgets, setBudgets] = useState({});
  const [loading, setLoading] = useState(false);

  // Fetch all trips
  const fetchTrips = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/trips');
      setTrips(response.data);
    } catch (error) {
      console.error('Error fetching trips:', error);
      toast.error('Failed to fetch trips');
    } finally {
      setLoading(false);
    }
  };

  // Create new trip
  const createTrip = async (tripData) => {
    try {
      setLoading(true);
      const response = await axios.post('/api/trips', tripData);
      setTrips(prev => [response.data, ...prev]);
      toast.success('Trip created successfully!');
      return { success: true, trip: response.data };
    } catch (error) {
      const message = error.response?.data?.error || 'Failed to create trip';
      toast.error(message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  // Update trip
  const updateTrip = async (tripId, updates) => {
    try {
      setLoading(true);
      const response = await axios.put(`/api/trips/${tripId}`, updates);
      setTrips(prev => prev.map(trip => 
        trip._id === tripId ? response.data : trip
      ));
      if (currentTrip?._id === tripId) {
        setCurrentTrip(response.data);
      }
      toast.success('Trip updated successfully!');
      return { success: true, trip: response.data };
    } catch (error) {
      const message = error.response?.data?.error || 'Failed to update trip';
      toast.error(message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  // Delete trip
  const deleteTrip = async (tripId) => {
    try {
      setLoading(true);
      await axios.delete(`/api/trips/${tripId}`);
      setTrips(prev => prev.filter(trip => trip._id !== tripId));
      if (currentTrip?._id === tripId) {
        setCurrentTrip(null);
      }
      // Clean up related data
      setItineraries(prev => {
        const newItineraries = { ...prev };
        delete newItineraries[tripId];
        return newItineraries;
      });
      setBudgets(prev => {
        const newBudgets = { ...prev };
        delete newBudgets[tripId];
        return newBudgets;
      });
      toast.success('Trip deleted successfully!');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.error || 'Failed to delete trip';
      toast.error(message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  // Fetch itinerary for a trip
  const fetchItinerary = async (tripId) => {
    try {
      const response = await axios.get(`/api/itinerary/${tripId}`);
      setItineraries(prev => ({
        ...prev,
        [tripId]: response.data
      }));
      return response.data;
    } catch (error) {
      console.error('Error fetching itinerary:', error);
      return null;
    }
  };

  // Generate AI itinerary
  const generateItinerary = async (tripId, itineraryData) => {
    try {
      setLoading(true);
      const response = await axios.post('/api/itinerary/generate', {
        tripId,
        ...itineraryData
      });
      
      setItineraries(prev => ({
        ...prev,
        [tripId]: response.data.itinerary
      }));
      
      toast.success('AI itinerary generated successfully!');
      return { success: true, itinerary: response.data.itinerary };
    } catch (error) {
      const message = error.response?.data?.error || 'Failed to generate itinerary';
      toast.error(message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  // Update itinerary
  const updateItinerary = async (tripId, updates) => {
    try {
      setLoading(true);
      const response = await axios.put(`/api/itinerary/${tripId}`, updates);
      setItineraries(prev => ({
        ...prev,
        [tripId]: response.data.itinerary
      }));
      toast.success('Itinerary updated successfully!');
      return { success: true, itinerary: response.data.itinerary };
    } catch (error) {
      const message = error.response?.data?.error || 'Failed to update itinerary';
      toast.error(message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  // Fetch budget for a trip
  const fetchBudget = async (tripId) => {
    try {
      const response = await axios.get(`/api/budget/${tripId}`);
      setBudgets(prev => ({
        ...prev,
        [tripId]: response.data
      }));
      return response.data;
    } catch (error) {
      console.error('Error fetching budget:', error);
      return null;
    }
  };

  // Update budget
  const updateBudget = async (tripId, budgetData) => {
    try {
      setLoading(true);
      const response = await axios.post(`/api/budget/${tripId}`, budgetData);
      setBudgets(prev => ({
        ...prev,
        [tripId]: response.data.budget
      }));
      toast.success('Budget updated successfully!');
      return { success: true, budget: response.data.budget };
    } catch (error) {
      const message = error.response?.data?.error || 'Failed to update budget';
      toast.error(message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  // Add expense
  const addExpense = async (tripId, expenseData) => {
    try {
      setLoading(true);
      const response = await axios.post(`/api/budget/${tripId}/expenses`, expenseData);
      setBudgets(prev => ({
        ...prev,
        [tripId]: response.data.budget
      }));
      toast.success('Expense added successfully!');
      return { success: true, expense: response.data.expense };
    } catch (error) {
      const message = error.response?.data?.error || 'Failed to add expense';
      toast.error(message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  // Get trip by ID
  const getTripById = (tripId) => {
    return trips.find(trip => trip._id === tripId);
  };

  // Get itinerary by trip ID
  const getItineraryByTripId = (tripId) => {
    return itineraries[tripId];
  };

  // Get budget by trip ID
  const getBudgetByTripId = (tripId) => {
    return budgets[tripId];
  };

  const value = {
    trips,
    currentTrip,
    itineraries,
    budgets,
    loading,
    fetchTrips,
    createTrip,
    updateTrip,
    deleteTrip,
    fetchItinerary,
    generateItinerary,
    updateItinerary,
    fetchBudget,
    updateBudget,
    addExpense,
    getTripById,
    getItineraryByTripId,
    getBudgetByTripId,
    setCurrentTrip
  };

  return (
    <TripContext.Provider value={value}>
      {children}
    </TripContext.Provider>
  );
};

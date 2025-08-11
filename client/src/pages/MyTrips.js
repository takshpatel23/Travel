import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTrip } from '../contexts/TripContext';
import { format } from 'date-fns';

function MyTrips() {
  const navigate = useNavigate();
  const { trips, fetchTrips, deleteTrip, loading } = useTrip();

  useEffect(() => {
    fetchTrips();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDelete = async (tripId) => {
    const confirmed = window.confirm('Delete this trip? This cannot be undone.');
    if (!confirmed) return;
    await deleteTrip(tripId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-900">My Trips</h1>
          <button
            onClick={() => navigate('/create-trip')}
            className="btn-primary px-4 py-2"
          >
            + New Trip
          </button>
        </div>

        {loading ? (
          <div className="min-h-[200px] flex items-center justify-center">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600" />
          </div>
        ) : trips.length === 0 ? (
          <div className="min-h-[240px] flex flex-col items-center justify-center bg-white rounded-xl shadow-travel p-10 text-center">
            <p className="text-lg text-gray-600 mb-4">You have no trips yet.</p>
            <button onClick={() => navigate('/create-trip')} className="btn-primary">
              Create your first trip
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {trips.map((trip) => (
              <div key={trip._id} className="bg-white rounded-xl shadow-travel overflow-hidden">
                <div className="p-5 border-b">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900">{trip.name}</h2>
                      <p className="text-sm text-gray-600 mt-1">
                        {trip.startDate ? format(new Date(trip.startDate), 'PPP') : '—'}
                        {' '}to{' '}
                        {trip.endDate ? format(new Date(trip.endDate), 'PPP') : '—'}
                      </p>
                    </div>
                    <span className="text-xs px-2 py-1 rounded bg-primary-50 text-primary-700">
                      {trip.travelStyle || 'leisure'}
                    </span>
                  </div>
                </div>
                <div className="p-5 flex items-center justify-between">
                  <div className="text-sm text-gray-700 space-x-4">
                    <span>People: {trip.numberOfPeople ?? 1}</span>
                    <span>Budget: ₹{Number(trip.budget || 0).toLocaleString()}</span>
                    {Array.isArray(trip.destinations) && trip.destinations.length > 0 && (
                      <span>
                        Destinations: {trip.destinations.map((d) => d.city).filter(Boolean).join(', ')}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      to={`/trip/${trip._id}`}
                      className="btn-secondary px-3 py-2 text-sm"
                    >
                      View
                    </Link>
                    {/* <Link
                      to={`/trip/${trip._id}/builder`}
                      className="px-3 py-2 text-sm rounded bg-travel-600 text-white hover:bg-travel-700"
                    >
                      Builder
                    </Link> */}
                    <button
                      onClick={() => handleDelete(trip._id)}
                      className="px-3 py-2 text-sm rounded bg-red-50 text-red-700 hover:bg-red-100"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyTrips;


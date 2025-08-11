import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function TripDetails() {
  const { id } = useParams();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/trips/${id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setTrip(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching trip details:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p className="text-center py-8">Loading trip details...</p>;
  if (!trip) return <p className="text-center py-8">Trip not found.</p>;

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{trip.name}</h1>
        <p className="text-gray-500 mb-4">
          {new Date(trip.startDate).toLocaleDateString()} -{" "}
          {new Date(trip.endDate).toLocaleDateString()}
        </p>
        <p className="text-gray-700 mb-6">{trip.description}</p>

        <div className="space-y-3 text-gray-800">
          <p><span className="font-semibold">People:</span> {trip.numberOfPeople}</p>
          <p><span className="font-semibold">Budget:</span> ${trip.budget}</p>
          <p><span className="font-semibold">Travel Style:</span> {trip.travelStyle}</p>
          {trip.destinations?.length > 0 && (
            <p><span className="font-semibold">Destinations:</span> {trip.destinations.map(d => d.city || d).join(", ")}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default TripDetails;

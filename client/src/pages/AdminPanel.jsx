import React, { useState } from "react";

function AdminPanel() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [cityName, setCityName] = useState("");
  const [history, setHistory] = useState("");
  const [places, setPlaces] = useState([{ name: "", description: "", image: "" }]);

  const [message, setMessage] = useState("");

  // Login handler to get JWT token
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5001/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) throw new Error("Login failed");
      const data = await res.json();
      setToken(data.token);
      localStorage.setItem("token", data.token);
      setMessage("Login successful!");
    } catch (err) {
      setMessage("Login failed");
    }
  };

  // Add new place input field
  const addPlace = () => {
    setPlaces([...places, { name: "", description: "", image: "" }]);
  };

  // Handle place change
  const handlePlaceChange = (index, field, value) => {
    const newPlaces = [...places];
    newPlaces[index][field] = value;
    setPlaces(newPlaces);
  };

  // Submit city data to backend
  const handleSubmitCity = async (e) => {
    e.preventDefault();
    if (!token) {
      setMessage("Please login first.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5001/api/admin/cities", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: cityName,
          history,
          places,
        }),
      });
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to add city");
      }
      setMessage("City added successfully!");
      // Clear form
      setCityName("");
      setHistory("");
      setPlaces([{ name: "", description: "", image: "" }]);
    } catch (err) {
      setMessage(err.message);
    }
  };

  // Logout
  const handleLogout = () => {
    setToken("");
    localStorage.removeItem("token");
    setMessage("Logged out");
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      {!token ? (
        <form onSubmit={handleLogin} className="mb-6">
          <h2 className="text-xl font-bold mb-2">Admin Login</h2>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border p-2 mb-2 w-full rounded"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border p-2 mb-4 w-full rounded"
            required
          />
          <button type="submit" className="bg-blue-600 text-white py-2 px-4 rounded">
            Login
          </button>
        </form>
      ) : (
        <>
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white py-2 px-4 rounded mb-4"
          >
            Logout
          </button>

          <h2 className="text-xl font-bold mb-4">Add New City</h2>
          <form onSubmit={handleSubmitCity}>
            <input
              type="text"
              placeholder="City Name"
              value={cityName}
              onChange={(e) => setCityName(e.target.value)}
              className="border p-2 mb-2 w-full rounded"
              required
            />
            <textarea
              placeholder="City History"
              value={history}
              onChange={(e) => setHistory(e.target.value)}
              className="border p-2 mb-4 w-full rounded"
              required
              rows={3}
            />

            <h3 className="font-semibold mb-2">Places to Visit</h3>
            {places.map((place, idx) => (
              <div key={idx} className="mb-4 border p-4 rounded bg-gray-50">
                <input
                  type="text"
                  placeholder="Place Name"
                  value={place.name}
                  onChange={(e) => handlePlaceChange(idx, "name", e.target.value)}
                  className="border p-2 mb-2 w-full rounded"
                  required
                />
                <textarea
                  placeholder="Description"
                  value={place.description}
                  onChange={(e) => handlePlaceChange(idx, "description", e.target.value)}
                  className="border p-2 mb-2 w-full rounded"
                  rows={2}
                  required
                />
                <input
                  type="text"
                  placeholder="Image URL"
                  value={place.image}
                  onChange={(e) => handlePlaceChange(idx, "image", e.target.value)}
                  className="border p-2 w-full rounded"
                />
              </div>
            ))}
            <button
              type="button"
              onClick={addPlace}
              className="bg-green-500 text-white py-1 px-3 rounded mb-4"
            >
              + Add Place
            </button>
            <br />
            <button type="submit" className="bg-blue-700 text-white py-2 px-4 rounded">
              Submit City
            </button>
          </form>
        </>
      )}

      {message && <p className="mt-4 text-red-600">{message}</p>}
    </div>
  );
}

export default AdminPanel;

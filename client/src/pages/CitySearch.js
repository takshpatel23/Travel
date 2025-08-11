import React, { useState } from "react";

function CitySearch({ onCitySelect }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  // Dummy city list
  const cities = [
    "Ahmedabad",
    "Mumbai",
    "Delhi",
    "Kolkata",
    "Chennai",
    "Bengaluru",
    "Pune",
    "Surat",
    "Jaipur",
    "Lucknow",
  ];

  // Handle search
  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.trim() === "") {
      setSuggestions([]);
    } else {
      const filtered = cities.filter((city) =>
        city.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filtered);
    }
  };

  // Handle city select
  const handleSelect = (city) => {
    setQuery(city);
    setSuggestions([]);
    if (onCitySelect) {
      onCitySelect(city);
    }
  };

  return (
    <div className="p-6 max-w-sm mx-auto">
      <input
        type="text"
        value={query}
        onChange={handleSearch}
        placeholder="Search city..."
        className="border p-2 w-full rounded"
      />

      {suggestions.length > 0 && (
        <ul className="border rounded mt-2 bg-white shadow">
          {suggestions.map((city, index) => (
            <li
              key={index}
              onClick={() => handleSelect(city)}
              className="p-2 hover:bg-gray-200 cursor-pointer"
            >
              {city}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default CitySearch;

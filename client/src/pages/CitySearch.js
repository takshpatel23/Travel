// import React, { useState } from "react";

// function CitySearch({ onCitySelect }) {
//   const [query, setQuery] = useState("");
//   const [suggestions, setSuggestions] = useState([]);

//   // Dummy city list
//   const cities = [
//     "Ahmedabad",
//     "Mumbai",
//     "Delhi",
//     "Kolkata",
//     "Chennai",
//     "Bengaluru",
//     "Pune",
//     "Surat",
//     "Jaipur",
//     "Lucknow",
//   ];

//   // Handle search
//   const handleSearch = (e) => {
//     const value = e.target.value;
//     setQuery(value);

//     if (value.trim() === "") {
//       setSuggestions([]);
//     } else {
//       const filtered = cities.filter((city) =>
//         city.toLowerCase().includes(value.toLowerCase())
//       );
//       setSuggestions(filtered);
//     }
//   };

//   // Handle city select
//   const handleSelect = (city) => {
//     setQuery(city);
//     setSuggestions([]);
//     if (onCitySelect) {
//       onCitySelect(city);
//     }
//   };

//   return (
//     <div className="p-6 max-w-sm mx-auto">
//       <input
//         type="text"
//         value={query}
//         onChange={handleSearch}
//         placeholder="Search city..."
//         className="border p-2 w-full rounded"
//       />

//       {suggestions.length > 0 && (
//         <ul className="border rounded mt-2 bg-white shadow">
//           {suggestions.map((city, index) => (
//             <li
//               key={index}
//               onClick={() => handleSelect(city)}
//               className="p-2 hover:bg-gray-200 cursor-pointer"
//             >
//               {city}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }

// export default CitySearch;
// import React, { useState } from "react";

// function CitySearch() {
//   const [query, setQuery] = useState("");
//   const [suggestions, setSuggestions] = useState([]);
//   const [selectedCity, setSelectedCity] = useState(null);

//   // This list can be fetched dynamically as well or kept static if you want
//   const cities = [
//     "Ahmedabad",
//     "Mumbai",
//     "Delhi",
//     "Kolkata",
//     "Chennai",
//     "Bengaluru",
//     "Pune",
//     "Surat",
//     "Jaipur",
//     "Lucknow",
//   ];

//   const handleSearch = (e) => {
//     const value = e.target.value;
//     setQuery(value);
//     if (value.trim() === "") {
//       setSuggestions([]);
//     } else {
//       const filtered = cities.filter((city) =>
//         city.toLowerCase().includes(value.toLowerCase())
//       );
//       setSuggestions(filtered);
//     }
//   };

//   // Fetch city details from backend API
//   const handleSelect = async (city) => {
//     setQuery(city);
//     setSuggestions([]);

//     try {
//       const response = await fetch(`/api/cities/${city}`);
//       if (!response.ok) {
//         throw new Error("City not found");
//       }
//       const data = await response.json();
//       setSelectedCity(data);
//     } catch (error) {
//       setSelectedCity(null);
//       alert("City details not found in database.");
//     }
//   };S

//   return (
//     <div className="p-6 max-w-4xl mx-auto">
//       {/* Search Box */}
//       <input
//         type="text"
//         value={query}
//         onChange={handleSearch}
//         placeholder="Search city..."
//         className="border p-2 w-full rounded"
//       />

//       {/* Suggestions */}
//       {suggestions.length > 0 && (
//         <ul className="border rounded mt-2 bg-white shadow">
//           {suggestions.map((city, index) => (
//             <li
//               key={index}
//               onClick={() => handleSelect(city)}
//               className="p-2 hover:bg-gray-200 cursor-pointer"
//             >
//               {city}
//             </li>
//           ))}
//         </ul>
//       )}

//       {/* City Info */}
//       {selectedCity && (
//         <div className="mt-6">
//           <h2 className="text-2xl font-bold">{selectedCity.name}</h2>
//           <p className="mt-2 text-gray-700">{selectedCity.history}</p>

//           <h3 className="text-xl mt-4 font-semibold">Best Places to Visit:</h3>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
//             {selectedCity.places.map((place, idx) => (
//               <div key={idx} className="border rounded-lg shadow p-3 bg-white">
//                 <img
//                   src={place.image}
//                   alt={place.name}
//                   className="w-full h-40 object-cover rounded"
//                 />
//                 <h4 className="mt-2 font-bold">{place.name}</h4>
//                 <p className="text-sm text-gray-600">{place.description}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

import React, { useState } from "react";

function CitySearch() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([
    "Mumbai",
    "Delhi",
    "Bengaluru",
    "Chennai",
    "Pune",
    "Ahmedabad",
  ]);
  const [selectedCity, setSelectedCity] = useState(null);

  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);

    if (!value.trim()) {
      setSuggestions([]);
    } else {
      // Simple filtering suggestions
      const filtered = ["Mumbai", "Delhi", "Bengaluru", "Chennai", "Pune","Ahmedabad"].filter(city =>
        city.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filtered);
    }
  };

  const handleSelect = async (city) => {
    setQuery(city);
    setSuggestions([]);

    try {
      // Adjust port if your backend runs on a different port
      const response = await fetch(`http://localhost:5001/api/cities/${city}`);
      if (!response.ok) throw new Error("City not found");

      const data = await response.json();
      setSelectedCity(data);
    } catch (err) {
      setSelectedCity(null);
      alert("City details not found in database.");
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <input
        type="text"
        value={query}
        onChange={handleSearch}
        placeholder="Search city..."
        className="border p-2 w-full rounded"
      />

      {suggestions.length > 0 && (
        <ul className="border rounded mt-2 bg-white shadow">
          {suggestions.map((city, idx) => (
            <li
              key={idx}
              onClick={() => handleSelect(city)}
              className="p-2 hover:bg-gray-200 cursor-pointer"
            >
              {city}
            </li>
          ))}
        </ul>
      )}

      {selectedCity && (
        <div className="mt-6">
          <h2 className="text-2xl font-bold">{selectedCity.name}</h2>
          <p className="mt-2">{selectedCity.history}</p>

          <h3 className="text-xl mt-4 font-semibold">Best Places to Visit:</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
            {selectedCity.places.map((place, i) => (
              <div key={i} className="border rounded-lg shadow p-3 bg-white">
                <img
                  src={place.image}
                  alt={place.name}
                  className="w-full h-40 object-cover rounded"
                />
                <h4 className="mt-2 font-bold">{place.name}</h4>
                <p className="text-sm">{place.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default CitySearch;

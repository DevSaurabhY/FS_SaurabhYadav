import React from 'react';

function LocationForm({ home, destination, setHome, setDestination, setDirections }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    setDirections(null); // reset directions before calculating
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <input
        type="text"
        placeholder="Enter home address"
        value={home}
        onChange={(e) => setHome(e.target.value)}
        style={{ width: '300px', marginRight: '10px' }}
        required
      />
      <input
        type="text"
        placeholder="Enter destination"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
        style={{ width: '300px', marginRight: '10px' }}
        required
      />
      <button type="submit">Show Route</button>
    </form>
  );
}

export default LocationForm;

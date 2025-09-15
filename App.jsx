import React, { useState } from 'react';
import LocationForm from './components/LocationForm';
import MapContainer from './components/MapContainer';

function App() {
  const [home, setHome] = useState('');
  const [destination, setDestination] = useState('');
  const [directions, setDirections] = useState(null);

  return (
    <div className="App">
      <h1>Student Commute Optimizer</h1>
      <LocationForm
        home={home}
        destination={destination}
        setHome={setHome}
        setDestination={setDestination}
        setDirections={setDirections}
      />
      <MapContainer
        home={home}
        destination={destination}
        directions={directions}
        setDirections={setDirections}
      />
    </div>
  );
}

export default App;

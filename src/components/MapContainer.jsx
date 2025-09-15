import React, { useEffect, useState } from 'react';
import { GoogleMap, LoadScript, Marker, DirectionsRenderer } from '@react-google-maps/api';

// Add your Google Maps API key here
const GOOGLE_MAPS_API_KEY = 'YOUR_API_KEY_HERE';

const containerStyle = {
  width: '100%',
  height: '600px',
};

const defaultCenter = {
  lat: 37.7749,
  lng: -122.4194,
};

const mockNearbyStudents = [
  { id: 1, name: 'Alice', position: { lat: 37.779, lng: -122.429 } },
  { id: 2, name: 'Bob', position: { lat: 37.770, lng: -122.410 } },
];

function MapContainer({ home, destination, directions, setDirections }) {
  const [map, setMap] = useState(null);

  useEffect(() => {
    if (!home || !destination) return;

    const directionsService = new window.google.maps.DirectionsService();

    directionsService.route(
      {
        origin: home,
        destination: destination,
        travelMode: window.google.maps.TravelMode.DRIVING,
      },
      (result, status) => {
        if (status === window.google.maps.DirectionsStatus.OK) {
          setDirections(result);
        } else {
          alert('Could not find route: ' + status);
        }
      }
    );
  }, [home, destination, setDirections]);

  return (
    <LoadScript googleMapsApiKey={GOOGLE_MAPS_API_KEY}>
      <GoogleMap mapContainerStyle={containerStyle} center={defaultCenter} zoom={13} onLoad={map => setMap(map)}>
        {directions && <DirectionsRenderer directions={directions} />}

        {mockNearbyStudents.map((student) => (
          <Marker
            key={student.id}
            position={student.position}
            label={student.name}
            onClick={() => alert(`Chat with ${student.name} (mock)`)}
          />
        ))}
      </GoogleMap>
    </LoadScript>
  );
}

export default MapContainer;

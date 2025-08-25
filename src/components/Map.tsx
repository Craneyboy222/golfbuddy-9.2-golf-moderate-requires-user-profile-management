import React from 'react';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';

type MapProps = {
  lat: number;
  lng: number;
  zoom?: number;
  className?: string;
};

const Map: React.FC<MapProps> = ({ lat, lng, zoom = 10, className = '' }) => {
  return (
    <LoadScript googleMapsApiKey="YOUR_GOOGLE_MAPS_API_KEY">
      <GoogleMap
        mapContainerClassName={`w-full h-full ${className}`}
        center={{ lat, lng }}
        zoom={zoom}
      >
        <Marker position={{ lat, lng }} />
      </GoogleMap>
    </LoadScript>
  );
};

export default Map;
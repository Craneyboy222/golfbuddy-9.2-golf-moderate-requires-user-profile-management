import { useState, useEffect } from 'react';

interface GeolocationPosition {
  latitude: number;
  longitude: number;
}

function useGeolocation() {
  const [position, setPosition] = useState<GeolocationPosition | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      return;
    }

    const success = (pos: GeolocationPosition) => {
      setPosition({
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
      });
    };

    const error = (err: GeolocationPositionError) => {
      setError(err.message);
    };

    const watcher = navigator.geolocation.watchPosition(success, error);
    return () => navigator.geolocation.clearWatch(watcher);
  }, []);

  return { position, error };
}

export default useGeolocation;
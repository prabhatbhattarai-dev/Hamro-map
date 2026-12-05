import { useState } from 'react';
import { FiCompass, FiCrosshair, FiMap, FiMinus, FiPlus } from 'react-icons/fi';
import { useMap } from 'react-leaflet';

export default function MapControls({ layer, toggleLayer }) {
  const map = useMap();
  const [locationMessage, setLocationMessage] = useState('');

  const handleLocate = () => {
    if (!navigator.geolocation) {
      setLocationMessage('Location is not supported by this browser.');
      return;
    }

    setLocationMessage('Finding your location…');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocationMessage('');
        map.flyTo([coords.latitude, coords.longitude], 15, { duration: 2 });
      },
      () => setLocationMessage('Could not access your location. Check your browser permissions.'),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    );
  };

  return (
    <div className="map-controls-wrap">
      <div className="map-controls" role="group" aria-label="Map controls">
        <button type="button" onClick={() => map.zoomIn()} title="Zoom in" aria-label="Zoom in"><FiPlus /></button>
        <button type="button" onClick={() => map.zoomOut()} title="Zoom out" aria-label="Zoom out"><FiMinus /></button>
        <span className="map-controls-divider" aria-hidden="true" />
        <button type="button" onClick={() => map.flyTo([27.7000, 85.3300], 14, { duration: 1.5 })} title="Reset view" aria-label="Reset view"><FiCompass /></button>
        <button type="button" onClick={handleLocate} title="Locate me" aria-label="Locate me"><FiCrosshair /></button>
        <span className="map-controls-divider" aria-hidden="true" />
        <button
          type="button"
          onClick={toggleLayer}
          className={layer === 'satellite' ? 'active' : ''}
          title={`Switch to ${layer === 'dark' ? 'satellite' : 'dark'} map`}
          aria-label={`Switch to ${layer === 'dark' ? 'satellite' : 'dark'} map`}
          aria-pressed={layer === 'satellite'}
        >
          <FiMap />
        </button>
      </div>
      {locationMessage && <span className="location-message" role="status">{locationMessage}</span>}
    </div>
  );
}

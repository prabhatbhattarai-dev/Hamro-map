import { useState } from 'react';

function PlusIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>;
}

function MinusIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" /></svg>;
}

function CompassIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="m15.7 8.3-2.2 5.2-5.2 2.2 2.2-5.2 5.2-2.2Z" /></svg>;
}

function CrosshairIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7" /><path d="M12 2v3m0 14v3M2 12h3m14 0h3" /></svg>;
}

export default function MapControls() {
  const [locationMessage, setLocationMessage] = useState('');

  const handleLocate = (map) => {
    if (!navigator.geolocation) {
      setLocationMessage('Location is not supported by this browser.');
      return;
    }

    setLocationMessage('Finding your location…');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocationMessage('');
        map.flyTo([coords.latitude, coords.longitude], 16, { duration: 1.8 });
      },
      () => setLocationMessage('Could not access your location.'),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    );
  };

  // useMap must be called within the MapContainer context.
  return <MapControlsPanel onLocate={handleLocate} locationMessage={locationMessage} />;
}

function MapControlsPanel({ onLocate, locationMessage }) {
  const { useMap } = requireReactLeaflet();
  const map = useMap();

  return (
    <div className="map-controls-wrap">
      <div className="map-controls" role="group" aria-label="Map controls">
        <button type="button" onClick={() => map.zoomIn()} aria-label="Zoom in" title="Zoom in"><PlusIcon /></button>
        <button type="button" onClick={() => map.zoomOut()} aria-label="Zoom out" title="Zoom out"><MinusIcon /></button>
        <span className="map-controls-divider" />
        <button type="button" onClick={() => map.flyTo([27.7000, 85.3300], 14, { duration: 1.6 })} aria-label="Reset view" title="Reset view"><CompassIcon /></button>
        <button type="button" onClick={() => onLocate(map)} aria-label="Locate me" title="Locate me"><CrosshairIcon /></button>
      </div>
      {locationMessage && <span className="location-message" role="status">{locationMessage}</span>}
    </div>
  );
}

// Keep the hook import explicit and compatible with the standard React-Leaflet API.
import * as ReactLeaflet from 'react-leaflet';
function requireReactLeaflet() {
  return ReactLeaflet;
}

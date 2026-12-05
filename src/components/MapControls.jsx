import { useState } from 'react';
import { FiCompass, FiCrosshair, FiMaximize, FiMinus, FiPlus } from 'react-icons/fi';
import { Circle, CircleMarker, useMap } from 'react-leaflet';

const DEFAULT_CENTER = [27.7, 85.33];

export default function MapControls() {
  const map = useMap();
  const [location, setLocation] = useState(null);
  const [status, setStatus] = useState('');

  const locateMe = () => {
    if (!navigator.geolocation) {
      setStatus('Geolocation is not supported by this browser.');
      return;
    }

    setStatus('Finding your location…');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const point = [coords.latitude, coords.longitude];
        setLocation({ point, accuracy: coords.accuracy });
        setStatus(`Location accuracy: about ${Math.round(coords.accuracy)} m`);
        map.flyTo(point, 16, { duration: 1.8 });
      },
      (error) => {
        const message = error.code === error.PERMISSION_DENIED
          ? 'Location permission was denied.'
          : 'Unable to determine your location. Try again.';
        setStatus(message);
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 },
    );
  };

  const toggleFullscreen = async () => {
    const container = map.getContainer();
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await container.requestFullscreen();
      window.setTimeout(() => map.invalidateSize(), 100);
    } catch {
      setStatus('Fullscreen is not available in this browser.');
    }
  };

  return (
    <>
      {location && <>
        <Circle center={location.point} radius={location.accuracy} pathOptions={{ color: '#D8AD46', fillColor: '#D8AD46', fillOpacity: 0.12, weight: 1 }} />
        <CircleMarker center={location.point} radius={6} pathOptions={{ color: '#fff', weight: 2, fillColor: '#D8AD46', fillOpacity: 1 }} />
      </>}
      <div className="map-controls-wrap">
        <div className="map-controls" role="group" aria-label="Map controls">
          <button type="button" onClick={() => map.zoomIn()} title="Zoom in" aria-label="Zoom in"><FiPlus /></button>
          <button type="button" onClick={() => map.zoomOut()} title="Zoom out" aria-label="Zoom out"><FiMinus /></button>
          <span className="map-controls-divider" aria-hidden="true" />
          <button type="button" onClick={() => map.flyTo(DEFAULT_CENTER, 14, { duration: 1.5 })} title="Reset map view" aria-label="Reset map view"><FiCompass /></button>
          <button type="button" onClick={locateMe} title="Locate me" aria-label="Locate me"><FiCrosshair /></button>
          <button type="button" onClick={toggleFullscreen} title="Toggle fullscreen" aria-label="Toggle fullscreen"><FiMaximize /></button>
        </div>
        {status && <div className="map-control-status" role="status">{status}<button type="button" onClick={() => setStatus('')} aria-label="Dismiss message">×</button></div>}
      </div>
    </>
  );
}

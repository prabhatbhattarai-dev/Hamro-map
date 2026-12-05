import { useState } from 'react';
import { FiCheck, FiCopy, FiHeart, FiMapPin, FiShare2 } from 'react-icons/fi';
import { reverseGeocode } from '../services/geocoding.js';

const SAVED_KEY = 'kathmandu-lens:saved-places';

function getSaved() {
  try { return JSON.parse(localStorage.getItem(SAVED_KEY) ?? '[]'); } catch { return []; }
}

export default function LocationPanel({ location, onClose }) {
  const [placeName, setPlaceName] = useState('Looking up this location…');
  const [message, setMessage] = useState('');
  const [saved, setSaved] = useState(() => getSaved().some((item) => item.lat === location.lat && item.lng === location.lng));

  useState(() => {
    let active = true;
    reverseGeocode(location.lat, location.lng).then((result) => {
      if (active) setPlaceName(result || 'No place name available');
    }).catch(() => { if (active) setPlaceName('Place details unavailable'); });
    return () => { active = false; };
  });

  const coordinates = `${location.lat.toFixed(5)}, ${location.lng.toFixed(5)}`;
  const copy = async () => {
    try { await navigator.clipboard.writeText(coordinates); setMessage('Coordinates copied'); }
    catch { setMessage('Could not access clipboard'); }
  };
  const share = async () => {
    const url = new URL(window.location.href);
    url.searchParams.set('lat', location.lat.toFixed(5));
    url.searchParams.set('lng', location.lng.toFixed(5));
    try {
      if (navigator.share) await navigator.share({ title: placeName, url: url.toString() });
      else { await navigator.clipboard.writeText(url.toString()); setMessage('Share link copied'); }
    } catch (error) { if (error.name !== 'AbortError') setMessage('Unable to share this location'); }
  };
  const toggleSaved = () => {
    const existing = getSaved();
    const next = saved
      ? existing.filter((item) => item.lat !== location.lat || item.lng !== location.lng)
      : [{ lat: location.lat, lng: location.lng, label: placeName, savedAt: new Date().toISOString() }, ...existing].slice(0, 100);
    try { localStorage.setItem(SAVED_KEY, JSON.stringify(next)); setSaved(!saved); setMessage(saved ? 'Removed from saved places' : 'Place saved on this device'); }
    catch { setMessage('Could not save this place on this device'); }
  };

  return (
    <aside className="location-panel" aria-label="Selected map location">
      <button className="close-btn" type="button" onClick={onClose} aria-label="Close location details">×</button>
      <p className="location-kicker"><FiMapPin aria-hidden="true" /> MAP LOCATION</p>
      <h2>{placeName}</h2>
      <p className="location-coordinates">{coordinates}</p>
      <p className="location-note">Place names are provided by OpenStreetMap contributors and may not be available for every point.</p>
      <div className="location-actions">
        <button type="button" onClick={toggleSaved} aria-pressed={saved}>{saved ? <FiCheck /> : <FiHeart />}{saved ? 'Saved' : 'Save place'}</button>
        <button type="button" onClick={copy}><FiCopy />Copy coordinates</button>
        <button type="button" onClick={share}><FiShare2 />Share</button>
      </div>
      {message && <p className="location-feedback" role="status">{message}</p>}
    </aside>
  );
}

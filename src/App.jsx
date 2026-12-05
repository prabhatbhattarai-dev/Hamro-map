import { useState } from 'react';
import MapView from './components/MapView.jsx';
import MapLayers from './components/MapLayers.jsx';
import SearchBar from './components/SearchBar.jsx';
import PhotoPanel from './components/PhotoPanel.jsx';
import LocationPanel from './components/LocationPanel.jsx';
import { photos } from './data/photos.js';
import './App.css';
import './MapEnhancements.css';

const DEFAULT_LAYER = 'dark';
function getInitialLayer() {
  try {
    const stored = localStorage.getItem('kathmandu-lens:map-style');
    return stored || DEFAULT_LAYER;
  } catch { return DEFAULT_LAYER; }
}

export default function App() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [flyToTarget, setFlyToTarget] = useState(null);
  const [layer, setLayer] = useState(getInitialLayer);

  const handlePhotoSelect = (photo) => {
    setSelectedPhoto(photo);
    setSelectedLocation(null);
    setFlyToTarget({ lat: photo.lat, lng: photo.lng, id: photo.id });
  };
  const handleSearchSelect = (result) => {
    if (result.type === 'photo') handlePhotoSelect(result.photo);
    else if (result.type === 'place') {
      setSelectedPhoto(null);
      setSelectedLocation({ lat: result.place.lat, lng: result.place.lng });
      setFlyToTarget({ lat: result.place.lat, lng: result.place.lng, id: result.place.place_id });
    }
  };
  const changeLayer = (nextLayer) => {
    setLayer(nextLayer);
    try { localStorage.setItem('kathmandu-lens:map-style', nextLayer); } catch { /* Map style remains usable without storage. */ }
  };
  const inspectLocation = (location) => {
    setSelectedPhoto(null);
    setSelectedLocation(location);
  };

  return (
    <main className="app-container">
      <MapView
        photos={photos}
        onSelectPhoto={handlePhotoSelect}
        flyToTarget={flyToTarget}
        layer={layer}
        selectedPhotoId={selectedPhoto?.id}
        onLocationSelect={inspectLocation}
      />
      <div className="vignette" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <header className="app-header">
        <span className="header-mark" aria-hidden="true">K</span>
        <div className="header-content"><h1>The Kathmandu <em>Lens</em></h1><p>Street stories, framed in the city.</p></div>
        <span className="photo-count"><span /> {photos.length.toString().padStart(2, '0')} FRAMES</span>
      </header>
      <SearchBar photos={photos} onSelectResult={handleSearchSelect} />
      <MapLayers layer={layer} onChange={changeLayer} />
      {selectedPhoto
        ? <PhotoPanel photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
        : selectedLocation && <LocationPanel key={`${selectedLocation.lat}-${selectedLocation.lng}`} location={selectedLocation} onClose={() => setSelectedLocation(null)} />}
      <div className="map-caption" aria-live="polite"><span className="caption-line" /><span>Click the map to inspect coordinates</span></div>
    </main>
  );
}

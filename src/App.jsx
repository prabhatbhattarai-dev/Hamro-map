import { useState } from 'react';
import MapView from './components/MapView.jsx';
import MapControls from './components/MapControls.jsx';
import SearchBar from './components/SearchBar.jsx';
import PhotoPanel from './components/PhotoPanel.jsx';
import { photos } from './data/photos.js';
import './App.css';

const DEFAULT_CENTER = [27.7000, 85.3300];

export default function App() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [mapCenter, setMapCenter] = useState(DEFAULT_CENTER);
  const [zoomLevel, setZoomLevel] = useState(13);
  const [flyToTarget, setFlyToTarget] = useState(null);
  const [mapLayer, setMapLayer] = useState('Dark');

  const handlePhotoSelect = (photo) => {
    setSelectedPhoto(photo);
    setMapCenter([photo.lat, photo.lng]);
    setZoomLevel(16);
    setFlyToTarget({ lat: photo.lat, lng: photo.lng, id: photo.id });
  };

  return (
    <main className="app-container">
      <MapView
        photos={photos}
        onSelectPhoto={setSelectedPhoto}
        mapCenter={mapCenter}
        zoomLevel={zoomLevel}
        mapLayer={mapLayer}
        flyToTarget={flyToTarget}
      >
        <MapControls />
      </MapView>
      <div className="vignette" aria-hidden="true" />
      <header className="app-header">
        <span className="header-mark" aria-hidden="true">K</span>
        <div className="header-content">
          <h1>The Kathmandu <em>Lens</em></h1>
          <p>Street stories, framed in the city.</p>
        </div>
        <span className="photo-count"><span /> 03 FRAMES</span>
      </header>
      <SearchBar photos={photos} onSelectPhoto={handlePhotoSelect} />
      <button
        type="button"
        className="map-layer-toggle"
        onClick={() => setMapLayer((layer) => (layer === 'Dark' ? 'Satellite' : 'Dark'))}
        aria-label={`Switch to ${mapLayer === 'Dark' ? 'satellite' : 'dark'} map`}
        title={`Switch to ${mapLayer === 'Dark' ? 'satellite' : 'dark'} map`}
      >
        <span className="layer-preview" aria-hidden="true">{mapLayer === 'Dark' ? '◈' : '◉'}</span>
        <span>{mapLayer === 'Dark' ? 'Satellite' : 'Dark map'}</span>
      </button>
      <PhotoPanel photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
      <div className="map-caption" aria-hidden="true">
        <span className="caption-line" />
        <span>27°42′ N&nbsp; 85°19′ E</span>
      </div>
    </main>
  );
}

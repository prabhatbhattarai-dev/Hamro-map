import { useState } from 'react';
import MapView from './components/MapView.jsx';
import SearchBar from './components/SearchBar.jsx';
import PhotoPanel from './components/PhotoPanel.jsx';
import { photos } from './data/photos.js';
import './App.css';
import './MapEnhancements.css';

export default function App() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [flyToTarget, setFlyToTarget] = useState(null);
  const [layer, setLayer] = useState('dark');

  const handlePhotoSelect = (photo) => {
    setSelectedPhoto(photo);
    setFlyToTarget({ lat: photo.lat, lng: photo.lng, id: photo.id });
  };

  const toggleLayer = () => {
    setLayer((currentLayer) => (currentLayer === 'dark' ? 'satellite' : 'dark'));
  };

  return (
    <main className="app-container">
      <MapView
        photos={photos}
        onSelectPhoto={handlePhotoSelect}
        flyToTarget={flyToTarget}
        layer={layer}
        toggleLayer={toggleLayer}
      />
      <div className="vignette" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <header className="app-header">
        <span className="header-mark" aria-hidden="true">K</span>
        <div className="header-content">
          <h1>The Kathmandu <em>Lens</em></h1>
          <p>Street stories, framed in the city.</p>
        </div>
        <span className="photo-count"><span /> 03 FRAMES</span>
      </header>
      <SearchBar photos={photos} onSelectPhoto={handlePhotoSelect} />
      <PhotoPanel photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
      <div className="map-caption" aria-hidden="true">
        <span className="caption-line" />
        <span>27°42′ N&nbsp; 85°19′ E</span>
      </div>
    </main>
  );
}

import { useState } from 'react';
import MapView from './components/MapView.jsx';
import PhotoPanel from './components/PhotoPanel.jsx';
import { photos } from './data/photos.js';
import './App.css';

export default function App() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <main className="app-container">
      <MapView photos={photos} onSelectPhoto={setSelectedPhoto} />
      <div className="vignette" aria-hidden="true" />
      <header className="app-header">
        <span className="header-mark" aria-hidden="true">K</span>
        <div className="header-content">
          <h1>The Kathmandu <em>Lens</em></h1>
          <p>Street stories, framed in the city.</p>
        </div>
        <span className="photo-count"><span /> 03 FRAMES</span>
      </header>
      <PhotoPanel photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
      <div className="map-caption" aria-hidden="true">
        <span className="caption-line" />
        <span>27°42′ N&nbsp; 85°19′ E</span>
      </div>
    </main>
  );
}

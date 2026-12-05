import { useState } from 'react';
import MapView from './components/MapView';
import PhotoPanel from './components/PhotoPanel';
import { photos } from './data/photos';
import './App.css';

export default function App() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <div className="app-container">
      <div className="vignette"></div>
      <header className="app-header">
        <div className="header-content">
          <h1>The Kathmandu <em>Lens</em></h1>
          <p>Click a gold pin to explore the streets through my eyes.</p>
        </div>
      </header>
      <MapView photos={photos} onSelectPhoto={setSelectedPhoto} />
      <PhotoPanel photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
    </div>
  );
}

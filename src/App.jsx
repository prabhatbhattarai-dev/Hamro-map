import { useMemo, useState } from 'react';
import MapView from './components/MapView.jsx';
import PhotoPanel from './components/PhotoPanel.jsx';
import { photos } from './data/photos.js';
import './App.css';

const PROVINCES = ['All', 'Bagmati', 'Gandaki', 'Koshi', 'Madhesh', 'Lumbini', 'Karnali', 'Sudurpashchim'];

export default function App() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [flyToTarget, setFlyToTarget] = useState(null);
  const [activeProvince, setActiveProvince] = useState('All');

  const filteredPhotos = useMemo(() => activeProvince === 'All'
    ? photos
    : photos.filter((photo) => photo.province === activeProvince), [activeProvince]);

  const handleSelectPhoto = (photo) => {
    setSelectedPhoto(photo);
    setFlyToTarget({ lat: photo.lat, lng: photo.lng, zoom: 14, id: photo.id });
  };

  const handleProvinceChange = (province) => {
    setActiveProvince(province);
    setSelectedPhoto(null);
  };

  return (
    <main className="app-container">
      <aside className="sidebar">
        <header className="sidebar-header">
          <div className="brand-mark">H</div>
          <div><h1>Hamro Map</h1><p>Exploring Nepal's Heritage</p></div>
        </header>

        <div className="sidebar-intro">
          <span className="eyebrow">DISCOVER NEPAL</span>
          <h2>Stories written in stone.</h2>
          <p>Explore the temples, monasteries, and historic places that preserve Nepal's cultural identity.</p>
        </div>

        <section className="province-section">
          <div className="section-heading"><h3>Explore by Province</h3><span>{filteredPhotos.length} places</span></div>
          <nav className="province-filters" aria-label="Filter by province">
            {PROVINCES.map((province) => (
              <button key={province} type="button" className={`province-btn ${activeProvince === province ? 'active' : ''}`} onClick={() => handleProvinceChange(province)} aria-pressed={activeProvince === province}>{province}</button>
            ))}
          </nav>
        </section>

        <section className="locations-section">
          <div className="section-heading"><h3>Heritage Locations</h3><span>{filteredPhotos.length} results</span></div>
          <div className="location-list">
            {filteredPhotos.length > 0 ? filteredPhotos.map((photo) => (
              <button key={photo.id} type="button" className={`location-item ${selectedPhoto?.id === photo.id ? 'selected' : ''}`} onClick={() => handleSelectPhoto(photo)} aria-pressed={selectedPhoto?.id === photo.id}>
                <img src={photo.image} alt="" loading="lazy" />
                <span className="location-copy"><strong>{photo.name}</strong><span>{photo.district} · {photo.province}</span><small>{photo.established}</small></span>
                <span className="location-arrow">↗</span>
              </button>
            )) : <p className="empty-state">No locations have been added for this province yet.</p>}
          </div>
        </section>

        <footer className="sidebar-footer"><span className="footer-dot" /><span>NEPAL HERITAGE EXPLORER</span><span>2026</span></footer>
      </aside>

      <section className="map-area" aria-label="Map of Nepal">
        <MapView photos={filteredPhotos} selectedPhotoId={selectedPhoto?.id} onSelectPhoto={handleSelectPhoto} flyToTarget={flyToTarget} />
        <div className="map-brand"><span className="map-brand-icon">H</span><div><strong>Hamro Map</strong><span>NEPAL · CULTURE · HISTORY</span></div></div>
        <div className="map-location-count"><span className="count-dot" />{filteredPhotos.length} MAPPED LOCATIONS</div>
        {selectedPhoto && <PhotoPanel photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />}
      </section>
    </main>
  );
}

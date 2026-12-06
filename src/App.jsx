import { useState } from 'react';
import MapView from './components/MapView.jsx';
import MapLayers from './components/MapLayers.jsx';
import SearchBar from './components/SearchBar.jsx';
import PhotoPanel from './components/PhotoPanel.jsx';
import LocationPanel from './components/LocationPanel.jsx';
import { photos, provinces } from './data/photos.js';
import './App.css';
import './MapEnhancements.css';
import './Sidebar.css';

const DEFAULT_LAYER = 'dark';

function getInitialLayer() {
  try { return localStorage.getItem('kathmandu-lens:map-style') || DEFAULT_LAYER; }
  catch { return DEFAULT_LAYER; }
}

export default function App() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [flyToTarget, setFlyToTarget] = useState(null);
  const [activeProvince, setActiveProvince] = useState('All');
  const [layer, setLayer] = useState(getInitialLayer);

  const filteredPhotos = activeProvince === 'All'
    ? photos
    : photos.filter((photo) => photo.province === activeProvince);

  const selectPhoto = (photo) => {
    setSelectedPhoto(photo);
    setSelectedLocation(null);
    setActiveProvince(photo.province);
    setFlyToTarget({ lat: photo.lat, lng: photo.lng, id: photo.id });
  };

  const selectSearchResult = (result) => {
    if (result.type === 'photo') selectPhoto(result.photo);
    else if (result.type === 'place') {
      setSelectedPhoto(null);
      setSelectedLocation({ lat: result.place.lat, lng: result.place.lng });
      setFlyToTarget({ lat: result.place.lat, lng: result.place.lng, id: result.place.place_id });
    }
  };

  const inspectLocation = (location) => {
    setSelectedPhoto(null);
    setSelectedLocation(location);
  };

  const changeLayer = (nextLayer) => {
    setLayer(nextLayer);
    try { localStorage.setItem('kathmandu-lens:map-style', nextLayer); } catch { /* Storage is optional. */ }
  };

  const resetFilters = () => {
    setActiveProvince('All');
    setSelectedPhoto(null);
  };

  return (
    <main className="app-container">
      <aside className="sidebar" aria-label="Nepal heritage locations">
        <div className="sidebar-header">
          <p className="sidebar-eyebrow">A LIVING DIGITAL ARCHIVE</p>
          <h1>The Kathmandu Lens</h1>
          <p>Heritage, pilgrimage and place across all seven provinces of Nepal.</p>
        </div>
        <div className="filter-section">
          <p className="filter-label">EXPLORE BY PROVINCE</p>
          <nav className="category-filters province-filters" aria-label="Filter by province">
            {['All', ...provinces].map((province) => (
              <button key={province} type="button" className={`filter-btn${activeProvince === province ? ' active' : ''}`} aria-pressed={activeProvince === province} onClick={() => { setActiveProvince(province); setSelectedPhoto(null); }}>
                {province === 'All' ? 'All Nepal' : province}
              </button>
            ))}
          </nav>
        </div>
        <div className="location-list" aria-label={`${filteredPhotos.length} locations`}>
          <div className="list-heading"><span>{activeProvince === 'All' ? 'Across Nepal' : activeProvince}</span><span>{filteredPhotos.length} SITES</span></div>
          {filteredPhotos.map((photo) => (
            <button key={photo.id} type="button" className={`location-item${selectedPhoto?.id === photo.id ? ' is-selected' : ''}`} onClick={() => selectPhoto(photo)} aria-current={selectedPhoto?.id === photo.id ? 'true' : undefined}>
              <img src={photo.image} alt="" loading="lazy" />
              <span className="location-item-copy"><strong>{photo.name}</strong><span>{photo.district} · {photo.province}</span></span>
            </button>
          ))}
        </div>
        <p className="archive-note">Historical dates and attributions are marked uncertain where evidence varies. Coordinates are map pins, not surveyed boundaries.</p>
      </aside>

      <MapView photos={filteredPhotos} onSelectPhoto={selectPhoto} flyToTarget={flyToTarget} layer={layer} selectedPhotoId={selectedPhoto?.id} onLocationSelect={inspectLocation} />
      <div className="vignette" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <header className="app-header">
        <span className="header-mark" aria-hidden="true">K</span>
        <div className="header-content"><h1>The Kathmandu <em>Lens</em></h1><p>A living digital archive of Nepal's heritage</p></div>
        <span className="photo-count"><span /> {photos.length.toString().padStart(2, '0')} LOCATIONS</span>
      </header>
      <SearchBar photos={photos} onSelectResult={selectSearchResult} />
      <MapLayers layer={layer} onChange={changeLayer} />
      {selectedPhoto
        ? <PhotoPanel photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
        : selectedLocation && <LocationPanel key={`${selectedLocation.lat}-${selectedLocation.lng}`} location={selectedLocation} onClose={() => setSelectedLocation(null)} />}
      <div className="map-caption" aria-live="polite"><span className="caption-line" /><span>Showing {filteredPhotos.length} locations · <button type="button" onClick={resetFilters}>Reset filters</button></span></div>
    </main>
  );
}

import { useEffect, useMemo, useState } from 'react';
import { Circle, MapContainer, Marker, TileLayer, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { FiCrosshair } from 'react-icons/fi';
import MapControls from './MapControls.jsx';

const DEFAULT_CENTER = [28.3949, 84.124];
const NEPAL_BOUNDS = L.latLngBounds([26.3477, 80.0585], [30.4473, 88.2015]);

const pinIcon = new L.DivIcon({
  className: 'custom-marker',
  html: '<div class="pin-wrapper"><span class="pin-dot"></span></div>',
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});
const selectedPinIcon = new L.DivIcon({
  className: 'custom-marker selected-marker',
  html: '<div class="pin-wrapper"><span class="pin-dot"></span></div>',
  iconSize: [38, 38],
  iconAnchor: [19, 19],
});
const userLocationIcon = new L.DivIcon({
  className: 'user-location-marker',
  html: '<span class="user-location-dot"></span>',
  iconSize: [22, 22],
  iconAnchor: [11, 11],
});

export const MAP_STYLES = {
  dark: { name: 'Dark map', url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png?key=cb1_5lfy_1_ce3d33357d750d31988e767e', attribution: '&copy; OpenStreetMap contributors &copy; <a href="https://carto.com/attributions">CARTO</a>' },
  light: { name: 'Light map', url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', attribution: '&copy; OpenStreetMap contributors &copy; <a href="https://carto.com/attributions">CARTO</a>' },
  street: { name: 'Street map', url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png', attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' },
  satellite: { name: 'Satellite', url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', attribution: 'Tiles &copy; Esri' },
  hybrid: { name: 'Hybrid satellite', url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', labelsUrl: 'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', attribution: 'Tiles &copy; Esri' },
  terrain: { name: 'Terrain', url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Terrain_Base/MapServer/tile/{z}/{y}/{x}', attribution: 'Tiles &copy; Esri, USGS, NOAA', maxNativeZoom: 13 },
  topo: { name: 'Topographic', url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', attribution: 'Tiles &copy; Esri', maxNativeZoom: 16 },
};

const MAP_CREDITS = {
  dark: [
    { label: 'OpenStreetMap contributors', href: 'https://www.openstreetmap.org/copyright' },
    { label: 'CARTO', href: 'https://carto.com/attributions' },
  ],
  light: [
    { label: 'OpenStreetMap contributors', href: 'https://www.openstreetmap.org/copyright' },
    { label: 'CARTO', href: 'https://carto.com/attributions' },
  ],
  street: [{ label: 'OpenStreetMap contributors', href: 'https://www.openstreetmap.org/copyright' }],
  satellite: [{ label: 'Esri', href: 'https://www.esri.com/' }],
  hybrid: [{ label: 'Esri', href: 'https://www.esri.com/' }],
  terrain: [
    { label: 'Esri', href: 'https://www.esri.com/' },
    { label: 'USGS', href: 'https://www.usgs.gov/' },
    { label: 'NOAA', href: 'https://www.noaa.gov/' },
  ],
  topo: [{ label: 'Esri', href: 'https://www.esri.com/' }],
};

function MapAttribution({ layer }) {
  const credits = MAP_CREDITS[layer] ?? MAP_CREDITS.dark;
  return (
    <div className="custom-map-credit" aria-label="Map attribution and project credit">
      <span className="map-credit-title"><span aria-hidden="true">🇳🇵</span> Made in Nepal</span>
      <span className="map-credit-sources">
        Map data&nbsp;·&nbsp;
        {credits.map((credit, index) => (
          <span key={credit.label}>
            {index > 0 && ' · '}
            <a href={credit.href} target="_blank" rel="noreferrer">{credit.label}</a>
          </span>
        ))}
      </span>
    </div>
  );
}

function MapController({ flyToTarget }) {
  const map = useMap();
  useEffect(() => {
    if (flyToTarget && Number.isFinite(flyToTarget.lat) && Number.isFinite(flyToTarget.lng)) {
      map.flyTo([flyToTarget.lat, flyToTarget.lng], flyToTarget.zoom ?? 14, { duration: 1.5 });
    }
  }, [flyToTarget, map]);

  // Leaflet needs an explicit size refresh after responsive layout or browser chrome changes.
  useEffect(() => {
    const container = map.getContainer();
    let frame = 0;
    const refreshSize = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => map.invalidateSize({ pan: false, debounceMoveend: true }));
    };
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(refreshSize);
    observer?.observe(container);
    window.addEventListener('resize', refreshSize);
    window.visualViewport?.addEventListener('resize', refreshSize);
    refreshSize();
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener('resize', refreshSize);
      window.visualViewport?.removeEventListener('resize', refreshSize);
    };
  }, [map]);

  return null;
}

function MapClickInspector({ onLocationSelect }) {
  useMapEvents({ click: ({ latlng }) => onLocationSelect?.({ lat: latlng.lat, lng: latlng.lng }) });
  return null;
}

function LocateControl() {
  const map = useMap();
  const [location, setLocation] = useState(null);
  const [status, setStatus] = useState('');

  const handleLocate = () => {
    if (!navigator.geolocation) {
      setStatus('Geolocation is not supported by this browser.');
      return;
    }
    setStatus('Requesting your location…');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const point = L.latLng(coords.latitude, coords.longitude);
        if (!NEPAL_BOUNDS.contains(point)) {
          setStatus('Your current location is outside the Nepal map bounds.');
          return;
        }
        setLocation({ lat: point.lat, lng: point.lng, accuracy: coords.accuracy });
        setStatus('Showing your current location.');
        map.flyTo(point, 14, { duration: 1.5 });
      },
      (error) => {
        if (error.code === error.PERMISSION_DENIED) setStatus('Location access was denied. Allow it in your browser settings to use this feature.');
        else if (error.code === error.TIMEOUT) setStatus('Location request timed out. Please try again.');
        else setStatus('Could not determine your location. Please try again.');
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    );
  };

  return (
    <>
      <div className="locate-control-wrap">
        <button className="locate-btn" type="button" onClick={handleLocate} title="Find my location" aria-label="Find my location"><FiCrosshair size={20} /></button>
        {status && <div className="locate-status" role="status">{status}</div>}
      </div>
      {location && <>
        <Circle center={[location.lat, location.lng]} radius={location.accuracy} pathOptions={{ color: '#4285f4', fillColor: '#4285f4', fillOpacity: 0.12, weight: 1 }} />
        <Marker position={[location.lat, location.lng]} icon={userLocationIcon} title="Your current location" alt="Your current location" />
      </>}
    </>
  );
}

export default function MapView({ photos = [], onSelectPhoto, flyToTarget, layer = 'dark', onLocationSelect, selectedPhotoId }) {
  const selectedStyle = MAP_STYLES[layer] ?? MAP_STYLES.dark;
  const markers = useMemo(() => photos.filter((photo) => Number.isFinite(photo.lat) && Number.isFinite(photo.lng)).map((photo) => (
    <Marker
      key={photo.id}
      position={[photo.lat, photo.lng]}
      icon={photo.id === selectedPhotoId ? selectedPinIcon : pinIcon}
      eventHandlers={{ click: () => onSelectPhoto?.(photo) }}
      title={photo.name ?? photo.title}
      alt={`Open heritage details: ${photo.name ?? photo.title}`}
      keyboard
    />
  )), [photos, onSelectPhoto, selectedPhotoId]);

  return (
    <>
      <MapContainer center={DEFAULT_CENTER} zoom={7} minZoom={7} maxZoom={19} maxBounds={NEPAL_BOUNDS} maxBoundsViscosity={1} className="map-container" zoomControl={false} attributionControl={false} scrollWheelZoom doubleClickZoom>
        <MapController flyToTarget={flyToTarget} />
        <MapClickInspector onLocationSelect={onLocationSelect} />
        <TileLayer key={layer} url={selectedStyle.url} attribution={selectedStyle.attribution} maxNativeZoom={selectedStyle.maxNativeZoom} maxZoom={19} updateWhenZooming={false} />
        {selectedStyle.labelsUrl && <TileLayer key={`${layer}-labels`} url={selectedStyle.labelsUrl} attribution={selectedStyle.attribution} maxNativeZoom={19} maxZoom={19} pane="overlayPane" />}
        {markers}
        <LocateControl />
        <MapControls />
      </MapContainer>
      <MapAttribution layer={layer} />
    </>
  );
}

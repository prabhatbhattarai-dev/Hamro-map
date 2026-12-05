import { useEffect, useMemo } from 'react';
import { MapContainer, Marker, TileLayer, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import MapControls from './MapControls.jsx';

const DEFAULT_CENTER = [27.7, 85.33];

const pinIcon = new L.DivIcon({
  className: 'custom-marker',
  html: '<div class="pin-wrapper"><div class="pin-pulse"></div><div class="pin-dot"></div></div>',
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});
const selectedPinIcon = new L.DivIcon({
  className: 'custom-marker selected-marker',
  html: '<div class="pin-wrapper"><div class="pin-pulse"></div><div class="pin-dot"></div></div>',
  iconSize: [38, 38],
  iconAnchor: [19, 19],
});

// Public raster services with their respective attribution and native tile limits.
export const MAP_STYLES = {
  dark: { name: 'Dark map', url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png?key=cb1_5lfy_1_ce3d33357d750d31988e767e', attribution: '&copy; OpenStreetMap contributors &copy; <a href="https://carto.com/attributions">CARTO</a>', maxNativeZoom: 18, preview: 'dark' },
  light: { name: 'Light map', url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', attribution: '&copy; OpenStreetMap contributors &copy; <a href="https://carto.com/attributions">CARTO</a>', maxNativeZoom: 20, preview: 'light' },
  street: { name: 'Street map', url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png', attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors', maxNativeZoom: 19, preview: 'street' },
  satellite: { name: 'Satellite', url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', attribution: 'Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community', maxNativeZoom: 19, preview: 'satellite' },
  hybrid: { name: 'Hybrid satellite', url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', attribution: 'Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community', maxNativeZoom: 19, preview: 'hybrid', labelsUrl: 'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}' },
  terrain: { name: 'Terrain', url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Terrain_Base/MapServer/tile/{z}/{y}/{x}', attribution: 'Tiles &copy; Esri &mdash; Source: Esri, USGS, NOAA', maxNativeZoom: 13, preview: 'terrain' },
  topo: { name: 'Topographic', url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', attribution: 'Tiles &copy; Esri &mdash; Sources: Esri, Garmin, USGS, NGA, and the GIS User Community', maxNativeZoom: 19, preview: 'topo' },
};

function MapController({ flyToTarget }) {
  const map = useMap();
  useEffect(() => {
    if (flyToTarget && Number.isFinite(flyToTarget.lat) && Number.isFinite(flyToTarget.lng)) {
      map.flyTo([flyToTarget.lat, flyToTarget.lng], flyToTarget.zoom ?? 16, { duration: 1.8 });
    }
  }, [flyToTarget, map]);
  return null;
}

function MapClickInspector({ onLocationSelect }) {
  useMapEvents({ click: ({ latlng }) => onLocationSelect?.({ lat: latlng.lat, lng: latlng.lng }) });
  return null;
}

export default function MapView({ photos, onSelectPhoto, flyToTarget, layer = 'dark', onLocationSelect, selectedPhotoId }) {
  const selectedStyle = MAP_STYLES[layer] ?? MAP_STYLES.dark;
  const markers = useMemo(() => photos.map((photo) => (
    <Marker
      key={photo.id}
      position={[photo.lat, photo.lng]}
      icon={photo.id === selectedPhotoId ? selectedPinIcon : pinIcon}
      eventHandlers={{ click: () => onSelectPhoto(photo) }}
      title={photo.title}
      alt={`Open photo: ${photo.title}`}
      keyboard
    />
  )), [photos, onSelectPhoto, selectedPhotoId]);

  return (
    <MapContainer center={DEFAULT_CENTER} zoom={14} minZoom={2} maxZoom={19} className="map-container" zoomControl={false} scrollWheelZoom doubleClickZoom>
      <MapController flyToTarget={flyToTarget} />
      <MapClickInspector onLocationSelect={onLocationSelect} />
      <TileLayer key={layer} url={selectedStyle.url} attribution={selectedStyle.attribution} maxNativeZoom={selectedStyle.maxNativeZoom} maxZoom={19} updateWhenZooming={false} />
      {selectedStyle.labelsUrl && <TileLayer key={`${layer}-labels`} url={selectedStyle.labelsUrl} attribution={selectedStyle.attribution} maxNativeZoom={19} maxZoom={19} pane="overlayPane" />}
      {markers}
      <MapControls />
    </MapContainer>
  );
}

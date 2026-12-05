import { useEffect, useMemo } from 'react';
import { MapContainer, Marker, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import MapControls from './MapControls.jsx';

const DEFAULT_CENTER = [27.7000, 85.3300];

const pinIcon = new L.DivIcon({
  className: 'custom-marker',
  html: '<div class="pin-wrapper"><div class="pin-pulse"></div><div class="pin-dot"></div></div>',
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

const tileLayers = {
  dark: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ',
    maxNativeZoom: 16,
  },
  satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community',
    maxNativeZoom: 19,
  },
};

function MapController({ flyToTarget }) {
  const map = useMap();

  useEffect(() => {
    if (flyToTarget) {
      map.flyTo([flyToTarget.lat, flyToTarget.lng], 16, { duration: 2 });
    }
  }, [flyToTarget, map]);

  return null;
}

export default function MapView({ photos, onSelectPhoto, flyToTarget, layer, toggleLayer }) {
  const markers = useMemo(
    () => photos.map((photo) => (
      <Marker
        key={photo.id}
        position={[photo.lat, photo.lng]}
        icon={pinIcon}
        eventHandlers={{ click: () => onSelectPhoto(photo) }}
        title={photo.title}
        keyboard
      />
    )),
    [photos, onSelectPhoto],
  );

  const tiles = tileLayers[layer] ?? tileLayers.dark;

  return (
    <MapContainer center={DEFAULT_CENTER} zoom={14} className="map-container" zoomControl={false} scrollWheelZoom>
      <MapController flyToTarget={flyToTarget} />
      <TileLayer
        url={tiles.url}
        attribution={tiles.attribution}
        maxNativeZoom={tiles.maxNativeZoom}
        maxZoom={19}
      />
      {markers}
      <MapControls layer={layer} toggleLayer={toggleLayer} />
    </MapContainer>
  );
}

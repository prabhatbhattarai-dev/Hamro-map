import { useEffect, useMemo } from 'react';
import { MapContainer, Marker, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const pinIcon = new L.DivIcon({
  className: 'custom-marker',
  html: '<div class="pin-wrapper"><div class="pin-pulse"></div><div class="pin-dot"></div></div>',
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

const tileLayers = {
  Dark: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ',
  },
  Satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community',
  },
};

function MapController({ mapCenter, zoomLevel, flyToTarget }) {
  const map = useMap();

  useEffect(() => {
    if (flyToTarget) {
      map.flyTo([flyToTarget.lat, flyToTarget.lng], 16, { duration: 1.8 });
      return;
    }

    map.flyTo(mapCenter, zoomLevel, { duration: 1.5 });
  }, [map, mapCenter, zoomLevel, flyToTarget]);

  return null;
}

export default function MapView({
  photos,
  onSelectPhoto,
  mapCenter,
  zoomLevel,
  mapLayer,
  flyToTarget,
  children,
}) {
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

  const tiles = tileLayers[mapLayer] ?? tileLayers.Dark;

  return (
    <MapContainer
      center={mapCenter}
      zoom={zoomLevel}
      className="map-container"
      zoomControl={false}
      scrollWheelZoom
    >
      <MapController mapCenter={mapCenter} zoomLevel={zoomLevel} flyToTarget={flyToTarget} />
      <TileLayer url={tiles.url} attribution={tiles.attribution} />
      {markers}
      {children}
    </MapContainer>
  );
}

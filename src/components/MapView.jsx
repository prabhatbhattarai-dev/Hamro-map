import { useMemo } from 'react';
import { MapContainer, Marker, TileLayer } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const pinIcon = new L.DivIcon({
  className: 'custom-marker',
  html: '<div class="pin-wrapper"><div class="pin-pulse"></div><div class="pin-dot"></div></div>',
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

export default function MapView({ photos, onSelectPhoto }) {
  const markers = useMemo(
    () =>
      photos.map((photo) => (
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

  return (
    <MapContainer
      center={[27.7000, 85.3300]}
      zoom={13}
      className="map-container"
      zoomControl={false}
      scrollWheelZoom
    >
      <TileLayer
        url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}"
        attribution='Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ'
      />
      {markers}
    </MapContainer>
  );
}

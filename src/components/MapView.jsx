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
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png?key=cb1_51fy_1_ce3d33357d750d31988e767e"
        attribution='&copy; <a href="https://carto.com/attributions">CARTO</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      {markers}
    </MapContainer>
  );
}

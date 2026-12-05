import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const customIcon = new L.DivIcon({
  className: 'custom-marker',
  html: `
    <div class="pin-wrapper">
      <div class="pin-pulse"></div>
      <div class="pin-dot"></div>
    </div>
  `,
  iconSize: [30, 30],
  iconAnchor: [15, 15]
});

export default function MapView({ photos, onSelectPhoto }) {
  return (
    <MapContainer center={[27.7000, 85.3300]} zoom={13} className="map-container" zoomControl={false}>
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png?key=cb1_51fy_1_ce3d33357d750d31988e767e"
        attribution='&copy; <a href="https://carto.com/attributions">CARTO</a>'
      />
      {photos.map((photo) => (
        <Marker 
          key={photo.id} 
          position={[photo.lat, photo.lng]} 
          icon={customIcon}
          eventHandlers={{ click: () => onSelectPhoto(photo) }}
        />
      ))}
    </MapContainer>
  );
}

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// A premium pulsing gold marker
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
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      
      {photos.map((photo) => (
        <Marker 
          key={photo.id} 
          position={[photo.lat, photo.lng]} 
          icon={customIcon}
          eventHandlers={{
            click: () => onSelectPhoto(photo),
          }}
        >
        </Marker>
      ))}
    </MapContainer>
  );
}

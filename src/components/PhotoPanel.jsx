import { FiExternalLink, FiMap } from 'react-icons/fi';

export default function PhotoPanel({ photo, onClose }) {
  if (!photo) return null;

  const name = photo.name ?? photo.title ?? 'Heritage site';
  const facts = [
    ['Established', photo.established || 'Not documented'],
    ['Built by / patron', photo.builtBy || 'Not documented'],
    ['Deity / tradition', photo.deity || 'Not documented'],
    ['Type', photo.category || 'Heritage site'],
  ];
  const hasVerifiedCoordinates = photo.coordinateStatus !== 'unverified'
    && Number.isFinite(photo.lat)
    && Number.isFinite(photo.lng);
  const directionsUrl = hasVerifiedCoordinates
    ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${photo.lat},${photo.lng}`)}`
    : null;

  return (
    <aside className="photo-panel heritage-panel" aria-label={`${name} details`}>
      <button className="close-btn" type="button" onClick={onClose} aria-label="Close details">×</button>
      <div className="photo-image-wrapper">
        <img className="panel-image" src={photo.image} alt={name} />
        <div className="image-gradient" aria-hidden="true" />
        <span className="image-label">{photo.district}{photo.province ? ` · ${photo.province}` : ''}</span>
      </div>
      <div className="photo-info">
        <p className="photo-kicker">HERITAGE RECORD / {String(photo.id).padStart(2, '0')}</p>
        <h2>{name}</h2>
        <p className="heritage-location">{photo.district}{photo.province ? `, ${photo.province}` : ''}</p>
        <div className="fact-grid" aria-label="Historical facts">
          {facts.map(([label, value]) => (
            <div className="fact-item" key={label}>
              <span className="fact-label">{label}</span>
              <strong className="fact-value">{value}</strong>
            </div>
          ))}
        </div>
        <section className="story">
          <h3>History &amp; context</h3>
          <p>{photo.history || photo.story || 'Historical information has not yet been verified.'}</p>
        </section>
        {hasVerifiedCoordinates ? (
          <>
            <p className="heritage-coordinates">{photo.lat.toFixed(4)}° N, {photo.lng.toFixed(4)}° E · {photo.coordinateStatus || 'approximate pin'}</p>
            <a className="directions-btn" href={directionsUrl} target="_blank" rel="noopener noreferrer" aria-label={`Get directions to ${name} in Google Maps`}>
              <FiMap aria-hidden="true" />
              <span>Get directions</span>
              <FiExternalLink aria-hidden="true" />
            </a>
          </>
        ) : (
          <p className="verification-note">Directions are unavailable because this location does not have verified map coordinates.</p>
        )}
        {photo.verification && <p className="verification-note">{photo.verification}</p>}
      </div>
    </aside>
  );
}

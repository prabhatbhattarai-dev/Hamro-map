export default function PhotoPanel({ photo, onClose }) {
  if (!photo) return null;
  const name = photo.name ?? photo.title;
  const facts = [
    ['Established', photo.established || 'Unknown'],
    ['Built by / patron', photo.builtBy || 'Unknown'],
    ['Deity / tradition', photo.deity || 'Not documented'],
    ['Type', photo.category || 'Heritage site'],
  ];

  return (
    <aside className="photo-panel heritage-panel" aria-label={`${name} details`}>
      <button className="close-btn" type="button" onClick={onClose} aria-label="Close details">×</button>
      <div className="photo-image-wrapper"><img className="panel-image" src={photo.image} alt={name} /><div className="image-gradient" aria-hidden="true" /><span className="image-label">{photo.district} · {photo.province}</span></div>
      <div className="photo-info">
        <p className="photo-kicker">HERITAGE RECORD / {String(photo.id).padStart(2, '0')}</p>
        <h2>{name}</h2>
        <p className="heritage-location">{photo.district}, {photo.province}</p>
        <div className="fact-grid" aria-label="Historical facts">
          {facts.map(([label, value]) => <div className="fact-item" key={label}><span className="fact-label">{label}</span><strong className="fact-value">{value}</strong></div>)}
        </div>
        <section className="story"><h3>History &amp; context</h3><p>{photo.history || photo.story || 'Historical information has not yet been verified.'}</p></section>
        {photo.coordinateStatus === 'unverified' || !Number.isFinite(photo.lat) || !Number.isFinite(photo.lng)
          ? <p className="verification-note">Map coordinates are not verified; this directory record is not pinned.</p>
          : <p className="heritage-coordinates">{photo.lat.toFixed(4)}° N, {photo.lng.toFixed(4)}° E · {photo.coordinateStatus || 'approximate pin'}</p>}
        {photo.verification && <p className="verification-note">{photo.verification}</p>}
      </div>
    </aside>
  );
}

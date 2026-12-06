export default function PhotoPanel({ photo, onClose }) {
  if (!photo) return null;

  return (
    <aside className="photo-panel heritage-panel" aria-label={`${photo.name} historical details`}>
      <button className="close-btn" type="button" onClick={onClose} aria-label="Close details"><span aria-hidden="true">✕</span></button>
      <div className="photo-image-wrapper">
        <img src={photo.image} alt={photo.name} className="panel-image" />
        <div className="image-gradient" aria-hidden="true" />
        <span className="image-label">{photo.district} · {photo.province}</span>
      </div>
      <div className="photo-info">
        <p className="photo-kicker">HERITAGE RECORD&nbsp; / &nbsp;{String(photo.id).padStart(2, '0')}</p>
        <h2>{photo.name}</h2>
        <p className="district-text">{photo.district}, {photo.province} Province</p>
        <div className="fact-grid" aria-label="Historical facts">
          <div className="fact-item"><span className="fact-label">Established</span><span className="fact-value">{photo.established}</span></div>
          <div className="fact-item"><span className="fact-label">Built by</span><span className="fact-value">{photo.builtBy}</span></div>
          <div className="fact-item"><span className="fact-label">Deity</span><span className="fact-value">{photo.deity}</span></div>
          <div className="fact-item"><span className="fact-label">Type</span><span className="fact-value">{photo.category}</span></div>
        </div>
        <section className="story"><h3>History &amp; Reason</h3><p>{photo.history}</p></section>
        <p className="heritage-coordinates">{photo.lat.toFixed(4)}° N, {photo.lng.toFixed(4)}° E</p>
      </div>
    </aside>
  );
}

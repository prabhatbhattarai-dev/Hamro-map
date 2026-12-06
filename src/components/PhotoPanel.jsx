export default function PhotoPanel({ photo, onClose }) {
  if (!photo) return null;

  return (
    <aside className="photo-panel heritage-panel" aria-label={`${photo.title} heritage details`}>
      <button className="close-btn" type="button" onClick={onClose} aria-label="Close heritage details"><span aria-hidden="true">✕</span></button>
      <div className="photo-image-wrapper">
        <img src={photo.image} alt={photo.title} className="panel-image" />
        <div className="image-gradient" aria-hidden="true" />
        <span className="image-label">{photo.district} · {photo.province}</span>
      </div>
      <div className="photo-info">
        <p className="photo-kicker">HERITAGE RECORD&nbsp; / &nbsp;{String(photo.id).padStart(2, '0')}</p>
        <h2>{photo.title}</h2>
        <p className="heritage-location">{photo.type} · {photo.district}, {photo.province}</p>
        <div className="heritage-facts">
          <div><span>Historical name</span><strong>{photo.historicalName}</strong></div>
          <div><span>Period</span><strong>{photo.period}</strong></div>
          <div><span>Patron / attribution</span><strong>{photo.patron}</strong></div>
          <div><span>Architecture</span><strong>{photo.style}</strong></div>
          <div><span>Coordinates</span><strong>{photo.lat.toFixed(4)}° N, {photo.lng.toFixed(4)}° E</strong></div>
        </div>
        <section className="story"><h3>Why it matters</h3><p>{photo.significance || photo.story}</p></section>
        <section className="story history-story"><h3>History &amp; context</h3><p>{photo.history || photo.story}</p></section>
        {photo.verification && <p className="verification-note">Editorial note: {photo.verification}</p>}
        {photo.references?.length > 0 && <div className="heritage-references"><h3>References</h3>{photo.references.map((reference) => <a key={reference.url} href={reference.url} target="_blank" rel="noreferrer">{reference.label} ↗</a>)}</div>}
        <div className="camera-settings"><span aria-hidden="true">◉</span><span>{photo.camera}</span></div>
      </div>
    </aside>
  );
}

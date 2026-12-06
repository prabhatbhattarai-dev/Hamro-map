export default function PhotoPanel({ photo, onClose }) {
  if (!photo) return null;

  const facts = [
    { label: 'Established', value: photo.established },
    { label: 'Built By', value: photo.builtBy },
    { label: 'Deity', value: photo.deity },
    { label: 'Type', value: photo.category },
  ];

  return (
    <aside className="photo-panel">
      <button className="close-btn" type="button" onClick={onClose} aria-label="Close details">×</button>
      <div className="panel-image-wrapper">
        <img className="panel-image" src={photo.image} alt={photo.name} />
        <div className="panel-image-overlay" />
        <span className="panel-image-label">{photo.province.toUpperCase()} · NEPAL</span>
      </div>
      <div className="panel-content">
        <span className="panel-eyebrow">HERITAGE LOCATION / {photo.district.toUpperCase()}</span>
        <h2>{photo.name}</h2>
        <p className="panel-location">{photo.district}, {photo.province}, Nepal</p>
        <section className="fact-section">
          <h3>Historical Facts</h3>
          <div className="fact-grid">
            {facts.map((fact) => <div className="fact-card" key={fact.label}><span className="fact-label">{fact.label}</span><strong className="fact-value">{fact.value}</strong></div>)}
          </div>
        </section>
        <section className="history-section">
          <span className="history-kicker">THE STORY BEHIND THE PLACE</span>
          <h3>History &amp; Reason</h3>
          <p>{photo.history}</p>
        </section>
        <div className="panel-coordinates"><span>COORDINATES</span><span>{photo.lat.toFixed(4)}° N, {photo.lng.toFixed(4)}° E</span></div>
      </div>
    </aside>
  );
}

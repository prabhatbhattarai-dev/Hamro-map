export default function PhotoPanel({ photo, onClose }) {
  if (!photo) return null;

  return (
    <aside className="photo-panel" aria-label={`${photo.title} photo details`}>
      <button className="close-btn" type="button" onClick={onClose} aria-label="Close photo details">
        <span aria-hidden="true">✕</span>
      </button>
      <div className="photo-image-wrapper">
        <img src={photo.image} alt={photo.title} className="panel-image" />
        <div className="image-gradient" aria-hidden="true" />
        <span className="image-label">KATHMANDU · NEPAL</span>
      </div>
      <div className="photo-info">
        <p className="photo-kicker">FIELD NOTE&nbsp; / &nbsp;0{photo.id}</p>
        <h2>{photo.title}</h2>
        <div className="camera-settings">
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M14 4h-4L8 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-4l-2-3Z" />
            <circle cx="12" cy="14" r="3" />
          </svg>
          <span>{photo.camera}</span>
        </div>
        <div className="story">
          <h3>The Story</h3>
          <p>{photo.story}</p>
        </div>
      </div>
    </aside>
  );
}

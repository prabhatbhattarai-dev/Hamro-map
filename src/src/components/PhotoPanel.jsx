export default function PhotoPanel({ photo, onClose }) {
  if (!photo) return null;

  return (
    <div className="photo-panel">
      <button className="close-btn" onClick={onClose}>✕</button>
      
      <div className="photo-image-wrapper">
        <img src={photo.image} alt={photo.title} className="panel-image" />
        <div className="image-gradient"></div>
      </div>
      
      <div className="photo-info">
        <h2>{photo.title}</h2>
        
        <div className="camera-settings">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>
          {photo.camera}
        </div>
        
        <div className="story">
          <h3>The Story</h3>
          <p>{photo.story}</p>
        </div>
      </div>
    </div>
  );
}

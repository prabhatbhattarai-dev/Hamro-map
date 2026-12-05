import { useState } from 'react';
import { FiChevronDown, FiLayers } from 'react-icons/fi';
import { MAP_STYLES } from './MapView.jsx';

export default function MapLayers({ layer, onChange }) {
  const [open, setOpen] = useState(false);
  const active = MAP_STYLES[layer] ?? MAP_STYLES.dark;

  return (
    <div className="map-layers">
      <button className="map-layers-trigger" type="button" aria-expanded={open} aria-haspopup="listbox" onClick={() => setOpen((value) => !value)}>
        <FiLayers aria-hidden="true" /><span>{active.name}</span><FiChevronDown className={open ? 'chevron-open' : ''} aria-hidden="true" />
      </button>
      {open && <div className="map-layers-menu" role="listbox" aria-label="Map style">
        {Object.entries(MAP_STYLES).map(([key, style]) => <button key={key} type="button" role="option" aria-selected={layer === key} className={`map-layer-option ${layer === key ? 'is-selected' : ''}`} onClick={() => { onChange(key); setOpen(false); }}>
          <span className={`map-layer-preview preview-${style.preview}`} aria-hidden="true"><i /><i /><i /></span><span>{style.name}</span>{layer === key && <span className="layer-check" aria-hidden="true">✓</span>}
        </button>)}
      </div>}
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { FiArrowUpRight, FiClock, FiMapPin, FiSearch, FiX } from 'react-icons/fi';
import { searchPlaces } from '../services/geocoding.js';

const HISTORY_KEY = 'kathmandu-lens:search-history';

function readHistory() {
  try { return JSON.parse(localStorage.getItem(HISTORY_KEY) ?? '[]'); } catch { return []; }
}

export default function SearchBar({ photos, onSelectResult }) {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState(readHistory);
  const requestId = useRef(0);
  const cleanQuery = query.trim();
  const photoResults = cleanQuery ? photos.filter((photo) => `${photo.title} ${photo.camera}`.toLocaleLowerCase().includes(cleanQuery.toLocaleLowerCase())) : [];

  useEffect(() => {
    if (cleanQuery.length < 3) { setPlaces([]); setLoading(false); return undefined; }
    const id = ++requestId.current;
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      try {
        const results = await searchPlaces(cleanQuery, controller.signal);
        if (requestId.current === id) setPlaces(results);
      } catch (error) {
        if (error.name !== 'AbortError' && requestId.current === id) setPlaces([]);
      } finally {
        if (requestId.current === id) setLoading(false);
      }
    }, 850);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [cleanQuery]);

  const select = (result) => {
    const nextHistory = [result.label, ...history.filter((entry) => entry !== result.label)].slice(0, 5);
    setHistory(nextHistory);
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(nextHistory)); } catch { /* Storage may be disabled. */ }
    onSelectResult(result);
    setQuery(''); setPlaces([]); setFocused(false);
  };

  const hasResults = photoResults.length > 0 || places.length > 0;
  const showDropdown = focused && (cleanQuery.length > 0 || (!cleanQuery && history.length > 0));

  return (
    <div className="search-container">
      <label className="search-field">
        <FiSearch className="search-icon" aria-hidden="true" />
        <input
          className="search-input"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onFocus={() => setFocused(true)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') { setQuery(''); setFocused(false); event.currentTarget.blur(); }
            if (event.key === 'Enter' && photoResults[0]) select({ type: 'photo', photo: photoResults[0], label: photoResults[0].title });
            else if (event.key === 'Enter' && places[0]) select({ type: 'place', place: places[0], label: places[0].display_name });
          }}
          placeholder="Search places, photos, coordinates…"
          aria-label="Search places and photographs"
          aria-expanded={showDropdown}
          aria-controls="search-results"
          autoComplete="off"
        />
        {query && <button className="search-clear" type="button" onClick={() => setQuery('')} aria-label="Clear search"><FiX /></button>}
        <kbd className="search-shortcut">ESC</kbd>
      </label>

      {showDropdown && <div className="search-dropdown" id="search-results" role="listbox" aria-label="Search results">
        {!cleanQuery && history.map((label) => <button key={label} type="button" className="search-history-item" onMouseDown={(event) => event.preventDefault()} onClick={() => { setQuery(label); setFocused(true); }}><FiClock aria-hidden="true" />{label}</button>)}
        {photoResults.map((photo) => <button key={`photo-${photo.id}`} type="button" role="option" aria-selected="false" className="search-result" onMouseDown={(event) => event.preventDefault()} onClick={() => select({ type: 'photo', photo, label: photo.title })}>
          <img src={photo.image} alt="" /><span className="search-result-copy"><strong>{photo.title}</strong><small>Photograph · {photo.camera}</small></span><FiArrowUpRight className="search-result-arrow" aria-hidden="true" />
        </button>)}
        {places.map((place) => <button key={`place-${place.place_id}`} type="button" role="option" aria-selected="false" className="search-result place-result" onMouseDown={(event) => event.preventDefault()} onClick={() => select({ type: 'place', place, label: place.display_name })}>
          <span className="place-result-icon"><FiMapPin aria-hidden="true" /></span><span className="search-result-copy"><strong>{place.name || place.display_name.split(',')[0]}</strong><small>{place.typeLabel} · {place.display_name}</small></span><FiArrowUpRight className="search-result-arrow" aria-hidden="true" />
        </button>)}
        {loading && <p className="search-message">Searching places…</p>}
        {cleanQuery.length >= 3 && !loading && !hasResults && <p className="search-message">No matches. Try another place or photo.</p>}
        {cleanQuery.length > 0 && cleanQuery.length < 3 && photoResults.length === 0 && <p className="search-message">Type at least 3 characters to search places.</p>}
        <p className="search-attribution">Place search by OpenStreetMap · Nominatim</p>
      </div>}
    </div>
  );
}

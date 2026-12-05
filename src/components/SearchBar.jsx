import { useMemo, useState } from 'react';
import { FiSearch, FiArrowUpRight } from 'react-icons/fi';

export default function SearchBar({ photos, onSelectPhoto }) {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    if (!normalizedQuery) return [];

    return photos.filter((photo) =>
      `${photo.title} ${photo.camera}`.toLocaleLowerCase().includes(normalizedQuery),
    );
  }, [photos, query]);

  const selectResult = (photo) => {
    onSelectPhoto(photo);
    setQuery('');
    setIsFocused(false);
  };

  return (
    <div className="search-container">
      <label className="search-field">
        <FiSearch className="search-icon" aria-hidden="true" />
        <input
          className="search-input"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => window.setTimeout(() => setIsFocused(false), 140)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setQuery('');
              setIsFocused(false);
              event.currentTarget.blur();
            }
            if (event.key === 'Enter' && results[0]) selectResult(results[0]);
          }}
          placeholder="Search places or camera…"
          aria-label="Search photos by place or camera"
          aria-expanded={isFocused && query.trim().length > 0}
          aria-controls="photo-search-results"
          autoComplete="off"
        />
        <kbd className="search-shortcut">⌘ K</kbd>
      </label>

      {isFocused && query.trim() && (
        <div className="search-dropdown" id="photo-search-results" role="listbox" aria-label="Matching photos">
          {results.length ? results.map((photo) => (
            <button
              className="search-result"
              type="button"
              role="option"
              aria-selected="false"
              key={photo.id}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => selectResult(photo)}
            >
              <img src={photo.image} alt="" />
              <span className="search-result-copy">
                <strong>{photo.title}</strong>
                <small>{photo.camera}</small>
              </span>
              <FiArrowUpRight className="search-result-arrow" aria-hidden="true" />
            </button>
          )) : (
            <p className="search-empty">No photo matches “{query}”.</p>
          )}
        </div>
      )}
    </div>
  );
}

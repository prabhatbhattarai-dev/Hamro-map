const SEARCH_CACHE_KEY = 'kathmandu-lens:nominatim-search:';
const REVERSE_CACHE_KEY = 'kathmandu-lens:nominatim-reverse:';
let lastRequestAt = 0;

async function waitForRateLimit(signal) {
  const now = Date.now();
  const delay = Math.max(0, 1100 - (now - lastRequestAt));
  if (delay) await new Promise((resolve, reject) => {
    const timer = window.setTimeout(resolve, delay);
    signal?.addEventListener('abort', () => { window.clearTimeout(timer); reject(new DOMException('Aborted', 'AbortError')); }, { once: true });
  });
  if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
  lastRequestAt = Date.now();
}

function readCache(key) {
  try { return JSON.parse(sessionStorage.getItem(key) ?? 'null'); } catch { return null; }
}
function writeCache(key, value) {
  try { sessionStorage.setItem(key, JSON.stringify(value)); } catch { /* Cache storage is optional. */ }
}

export async function searchPlaces(query, signal) {
  const normalized = query.trim().toLocaleLowerCase();
  const cacheKey = `${SEARCH_CACHE_KEY}${normalized}`;
  const cached = readCache(cacheKey);
  if (cached) return cached;
  await waitForRateLimit(signal);
  const params = new URLSearchParams({ q: query, format: 'jsonv2', addressdetails: '1', limit: '5' });
  const response = await fetch(`https://nominatim.openstreetmap.org/search?${params}`, { signal, headers: { Accept: 'application/json', 'Accept-Language': navigator.language || 'en' } });
  if (!response.ok) throw new Error(`Place search failed (${response.status})`);
  const data = await response.json();
  const places = data.filter((item) => Number.isFinite(Number(item.lat)) && Number.isFinite(Number(item.lon))).map((item) => ({
    ...item,
    lat: Number(item.lat),
    lng: Number(item.lon),
    name: item.name || item.display_name.split(',')[0],
    typeLabel: (item.type || item.class || 'place').replaceAll('_', ' '),
  }));
  writeCache(cacheKey, places);
  return places;
}

export async function reverseGeocode(lat, lng) {
  const key = `${REVERSE_CACHE_KEY}${lat.toFixed(4)}:${lng.toFixed(4)}`;
  const cached = readCache(key);
  if (cached) return cached;
  await waitForRateLimit();
  const params = new URLSearchParams({ lat: String(lat), lon: String(lng), format: 'jsonv2', zoom: '16' });
  const response = await fetch(`https://nominatim.openstreetmap.org/reverse?${params}`, { headers: { Accept: 'application/json', 'Accept-Language': navigator.language || 'en' } });
  if (!response.ok) throw new Error(`Reverse geocoding failed (${response.status})`);
  const result = await response.json();
  const label = result.name || result.display_name || '';
  writeCache(key, label);
  return label;
}

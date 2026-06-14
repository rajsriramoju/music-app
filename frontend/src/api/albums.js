// Thin client for the Spring Music backend REST API.
// The base URL is configured via VITE_API_BASE_URL (see .env); it defaults to the
// local Spring Boot server. CORS for this origin is enabled on the backend.

export const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

async function handleResponse(res) {
  if (!res.ok) {
    const detail = await res.text().catch(() => '')
    throw new Error(`Request failed: ${res.status} ${res.statusText}${detail ? ` — ${detail}` : ''}`)
  }
  // Some endpoints (DELETE, or GET of a missing album) return an empty body.
  const text = await res.text()
  return text ? JSON.parse(text) : null
}

const jsonHeaders = { 'Content-Type': 'application/json' }

export function getAlbums() {
  return fetch(`${API_BASE}/albums`).then(handleResponse)
}

export function getAlbum(id) {
  return fetch(`${API_BASE}/albums/${encodeURIComponent(id)}`).then(handleResponse)
}

// PUT creates a new album (the backend generates the id).
export function createAlbum(album) {
  return fetch(`${API_BASE}/albums`, {
    method: 'PUT',
    headers: jsonHeaders,
    body: JSON.stringify(album),
  }).then(handleResponse)
}

// POST updates an existing album (id must be present).
export function updateAlbum(album) {
  return fetch(`${API_BASE}/albums`, {
    method: 'POST',
    headers: jsonHeaders,
    body: JSON.stringify(album),
  }).then(handleResponse)
}

export function deleteAlbum(id) {
  return fetch(`${API_BASE}/albums/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  }).then(handleResponse)
}

export function getAppInfo() {
  return fetch(`${API_BASE}/appinfo`).then(handleResponse)
}

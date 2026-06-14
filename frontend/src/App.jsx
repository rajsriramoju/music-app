import { useCallback, useEffect, useMemo, useState } from 'react'
import './App.css'
import Header from './components/Header'
import AlbumForm from './components/AlbumForm'
import AlbumList from './components/AlbumList'
import {
  createAlbum,
  deleteAlbum,
  getAlbums,
  getAppInfo,
  updateAlbum,
} from './api/albums'

function App() {
  const [albums, setAlbums] = useState([])
  const [appInfo, setAppInfo] = useState(null)
  const [editing, setEditing] = useState(null)
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [online, setOnline] = useState(false)
  const [error, setError] = useState(null)
  const [query, setQuery] = useState('')

  const loadAlbums = useCallback(async () => {
    const data = await getAlbums()
    setAlbums(data ?? [])
    setOnline(true)
  }, [])

  useEffect(() => {
    let active = true
    async function init() {
      setLoading(true)
      try {
        const [albumData, info] = await Promise.all([getAlbums(), getAppInfo()])
        if (!active) return
        setAlbums(albumData ?? [])
        setAppInfo(info)
        setOnline(true)
        setError(null)
      } catch (err) {
        if (!active) return
        setOnline(false)
        setError(`Could not reach the backend API. Is it running? (${err.message})`)
      } finally {
        if (active) setLoading(false)
      }
    }
    init()
    return () => {
      active = false
    }
  }, [])

  async function runAction(action) {
    setBusy(true)
    setError(null)
    try {
      await action()
      await loadAlbums()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  function handleSave(album) {
    const isEditing = Boolean(album.id)
    runAction(async () => {
      if (isEditing) {
        await updateAlbum(album)
        setEditing(null)
      } else {
        await createAlbum(album)
      }
    })
  }

  function handleDelete(album) {
    if (!window.confirm(`Delete "${album.title}"?`)) return
    runAction(async () => {
      await deleteAlbum(album.id)
      if (editing?.id === album.id) setEditing(null)
    })
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return albums
    return albums.filter(
      (a) =>
        a.title?.toLowerCase().includes(q) ||
        a.artist?.toLowerCase().includes(q) ||
        a.genre?.toLowerCase().includes(q),
    )
  }, [albums, query])

  return (
    <div className="app">
      <Header appInfo={appInfo} albumCount={albums.length} online={online} />

      <main className="layout">
        <section className="sidebar">
          <AlbumForm
            key={editing?.id ?? 'new'}
            editing={editing}
            onSave={handleSave}
            onCancel={() => setEditing(null)}
            busy={busy}
          />
        </section>

        <section className="content">
          <div className="content-toolbar">
            <h2>Albums</h2>
            <input
              className="search"
              type="search"
              placeholder="Search title, artist, genre…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          {error && <div className="alert error">{error}</div>}
          {loading ? (
            <p className="empty">Loading albums…</p>
          ) : (
            <AlbumList
              albums={filtered}
              onEdit={setEditing}
              onDelete={handleDelete}
              busy={busy}
            />
          )}
        </section>
      </main>
    </div>
  )
}

export default App

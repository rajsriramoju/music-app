import { useState } from 'react'

const EMPTY = { title: '', artist: '', releaseYear: '', genre: '', trackCount: 0 }

// The parent remounts this component (via `key`) whenever the edit target changes,
// so the initial state can be derived directly from the `editing` prop.
function AlbumForm({ editing, onSave, onCancel, busy }) {
  const [form, setForm] = useState(() => (editing ? { ...EMPTY, ...editing } : EMPTY))

  const isEditing = Boolean(editing?.id)

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    onSave({
      ...form,
      trackCount: Number(form.trackCount) || 0,
    })
    if (!isEditing) setForm(EMPTY)
  }

  return (
    <form className="album-form card" onSubmit={handleSubmit}>
      <h2>{isEditing ? 'Edit album' : 'Add album'}</h2>

      <label>
        Title
        <input
          required
          value={form.title}
          onChange={(e) => update('title', e.target.value)}
          placeholder="Nevermind"
        />
      </label>

      <label>
        Artist
        <input
          required
          value={form.artist}
          onChange={(e) => update('artist', e.target.value)}
          placeholder="Nirvana"
        />
      </label>

      <div className="form-row">
        <label>
          Release year
          <input
            value={form.releaseYear}
            onChange={(e) => update('releaseYear', e.target.value)}
            placeholder="1991"
          />
        </label>
        <label>
          Genre
          <input
            value={form.genre}
            onChange={(e) => update('genre', e.target.value)}
            placeholder="Rock"
          />
        </label>
        <label>
          Tracks
          <input
            type="number"
            min="0"
            value={form.trackCount}
            onChange={(e) => update('trackCount', e.target.value)}
          />
        </label>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn primary" disabled={busy}>
          {isEditing ? 'Save changes' : 'Add album'}
        </button>
        {isEditing && (
          <button type="button" className="btn ghost" onClick={onCancel} disabled={busy}>
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}

export default AlbumForm

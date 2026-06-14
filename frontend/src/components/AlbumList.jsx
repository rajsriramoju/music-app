function AlbumCard({ album, onEdit, onDelete, busy }) {
  return (
    <article className="album-card card">
      <div className="album-card-body">
        <h3 title={album.title}>{album.title}</h3>
        <p className="album-artist">{album.artist}</p>
        <div className="album-tags">
          {album.genre && <span className="tag">{album.genre}</span>}
          {album.releaseYear && <span className="tag">{album.releaseYear}</span>}
          {album.trackCount > 0 && <span className="tag">{album.trackCount} tracks</span>}
        </div>
      </div>
      <div className="album-card-actions">
        <button className="btn small" onClick={() => onEdit(album)} disabled={busy}>
          Edit
        </button>
        <button className="btn small danger" onClick={() => onDelete(album)} disabled={busy}>
          Delete
        </button>
      </div>
    </article>
  )
}

function AlbumList({ albums, onEdit, onDelete, busy }) {
  if (albums.length === 0) {
    return <p className="empty">No albums yet. Add one using the form.</p>
  }

  return (
    <div className="album-grid">
      {albums.map((album) => (
        <AlbumCard
          key={album.id}
          album={album}
          onEdit={onEdit}
          onDelete={onDelete}
          busy={busy}
        />
      ))}
    </div>
  )
}

export default AlbumList

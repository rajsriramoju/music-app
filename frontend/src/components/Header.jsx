function Header({ appInfo, albumCount, online }) {
  const profiles = appInfo?.profiles?.length ? appInfo.profiles.join(', ') : 'default'

  return (
    <header className="app-header">
      <div className="brand">
        <span className="brand-logo" aria-hidden="true">🎵</span>
        <div>
          <h1>Spring Music</h1>
          <p className="brand-sub">React front end · Spring Boot API</p>
        </div>
      </div>
      <div className="header-meta">
        <span className={`status-dot ${online ? 'online' : 'offline'}`} />
        <span>{online ? 'API connected' : 'API offline'}</span>
        {online && <span className="meta-pill">{albumCount} albums</span>}
        {online && <span className="meta-pill">profile: {profiles}</span>}
      </div>
    </header>
  )
}

export default Header

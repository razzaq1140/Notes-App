import { LogOut, Pin, Search, Star, StickyNote } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Navbar({ view, onViewChange, searchTerm, onSearchChange }) {
  const { user, logout } = useAuth()

  const initial = (user?.displayName || user?.email || '?').charAt(0).toUpperCase()

  return (
    <header className="navbar">
      <div className="brand">
        <span className="pin-mark">
          <Pin size={13} />
        </span>
        Corkboard
      </div>

      <div className="search-wrap">
        <Search size={16} />
        <input
          type="text"
          placeholder="Search your notes…"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="nav-tabs">
        <button
          className={`nav-tab ${view === 'all' ? 'active' : ''}`}
          onClick={() => onViewChange('all')}
        >
          <StickyNote size={14} /> Notes
        </button>
        <button
          className={`nav-tab ${view === 'favorites' ? 'active' : ''}`}
          onClick={() => onViewChange('favorites')}
        >
          <Star size={14} /> Favorites
        </button>
      </div>

      <div className="nav-user">
        <span className="avatar" title={user?.email}>
          {initial}
        </span>
        <button className="logout-btn" onClick={logout} title="Log out">
          <LogOut size={17} />
        </button>
      </div>
    </header>
  )
}

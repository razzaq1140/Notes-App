import { Pin, Star, Trash2 } from 'lucide-react'
import { COLORS } from '../colors'
import { formatTimestamp } from '../utils/formatDate'

export default function NoteCard({ note, onTogglePin, onToggleFavorite, onDelete, onOpen }) {
  const bg = COLORS[note.color]?.hex || '#fffdf7'

  return (
    <div
      className={`note-card ${note.pinned ? 'pinned' : ''}`}
      style={{ background: bg }}
      onClick={() => onOpen(note)}
    >
      {note.pinned && (
        <span className="pin-badge">
          <Pin size={11} fill="currentColor" />
        </span>
      )}

      <div className="note-card-header">
        {note.title && <h3 className="note-title">{note.title}</h3>}
      </div>

      {note.content && <p className="note-content">{note.content}</p>}

      <div className="note-footer" onClick={(e) => e.stopPropagation()}>
        <span className="note-timestamp">{formatTimestamp(note.createdAt)}</span>
        <div className="note-actions">
          <button
            className={`icon-btn ${note.pinned ? 'active' : ''}`}
            title={note.pinned ? 'Unpin' : 'Pin'}
            onClick={() => onTogglePin(note)}
          >
            <Pin size={15} fill={note.pinned ? 'currentColor' : 'none'} />
          </button>
          <button
            className={`icon-btn ${note.favorite ? 'active' : ''}`}
            title={note.favorite ? 'Remove favorite' : 'Add to favorites'}
            onClick={() => onToggleFavorite(note)}
          >
            <Star size={15} fill={note.favorite ? 'currentColor' : 'none'} />
          </button>
          <button
            className="icon-btn"
            title="Delete note"
            onClick={() => onDelete(note.id)}
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </div>
  )
}

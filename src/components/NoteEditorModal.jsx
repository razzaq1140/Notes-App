import { useEffect, useState } from 'react'
import { Palette, Pin, Star, Trash2, X } from 'lucide-react'
import { COLORS } from '../colors'

export default function NoteEditorModal({ note, onClose, onSave, onDelete, onTogglePin, onToggleFavorite }) {
  const [title, setTitle] = useState(note.title)
  const [content, setContent] = useState(note.content)
  const [color, setColor] = useState(note.color || 'default')
  const [showColors, setShowColors] = useState(false)

  useEffect(() => {
    setTitle(note.title)
    setContent(note.content)
    setColor(note.color || 'default')
  }, [note])

  const handleClose = () => {
    const changes = {}
    if (title !== note.title) changes.title = title
    if (content !== note.content) changes.content = content
    if (color !== note.color) changes.color = color
    if (Object.keys(changes).length > 0) {
      onSave(note.id, changes)
    }
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div
        className="modal-card"
        style={{ background: COLORS[color]?.hex || '#fffdf7' }}
        onClick={(e) => e.stopPropagation()}
      >
        <input
          className="title-input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          autoFocus
        />
        <textarea
          className="content-input"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Take a note…"
        />

        <div className="composer-footer">
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, position: 'relative' }}>
            <button
              className={`icon-btn ${note.pinned ? 'active' : ''}`}
              title={note.pinned ? 'Unpin' : 'Pin'}
              onClick={() => onTogglePin(note)}
            >
              <Pin size={16} fill={note.pinned ? 'currentColor' : 'none'} />
            </button>
            <button
              className={`icon-btn ${note.favorite ? 'active' : ''}`}
              title={note.favorite ? 'Remove favorite' : 'Add to favorites'}
              onClick={() => onToggleFavorite(note)}
            >
              <Star size={16} fill={note.favorite ? 'currentColor' : 'none'} />
            </button>
            <button
              className="icon-btn"
              title="Background color"
              onClick={() => setShowColors((s) => !s)}
            >
              <Palette size={16} />
            </button>
            <button
              className="icon-btn"
              title="Delete note"
              onClick={() => {
                onDelete(note.id)
                onClose()
              }}
            >
              <Trash2 size={16} />
            </button>

            {showColors && (
              <div
                style={{
                  position: 'absolute',
                  top: '110%',
                  left: 0,
                  background: '#fff',
                  border: '1px solid var(--line)',
                  borderRadius: 10,
                  padding: 10,
                  boxShadow: 'var(--shadow-pop)',
                  display: 'flex',
                  gap: 8,
                  zIndex: 5,
                }}
              >
                {Object.entries(COLORS).map(([key, val]) => (
                  <button
                    key={key}
                    className={`color-dot ${color === key ? 'selected' : ''}`}
                    style={{ background: val.hex }}
                    title={val.label}
                    onClick={() => {
                      setColor(key)
                      setShowColors(false)
                    }}
                  />
                ))}
              </div>
            )}
          </div>

          <button className="btn-done" onClick={handleClose}>
            <X size={13} style={{ marginRight: 4, verticalAlign: -2 }} />
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

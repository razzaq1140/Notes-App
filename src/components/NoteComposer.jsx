import { useRef, useState } from 'react'
import { Check, Palette, Pin } from 'lucide-react'
import { COLORS } from '../colors'

export default function NoteComposer({ onCreate }) {
  const [expanded, setExpanded] = useState(false)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [color, setColor] = useState('default')
  const [pinned, setPinned] = useState(false)
  const [showColors, setShowColors] = useState(false)
  const wrapRef = useRef(null)

  const reset = () => {
    setTitle('')
    setContent('')
    setColor('default')
    setPinned(false)
    setShowColors(false)
    setExpanded(false)
  }

  const handleDone = async () => {
    if (title.trim() || content.trim()) {
      await onCreate({ title: title.trim(), content: content.trim(), color, pinned })
    }
    reset()
  }

  return (
    <div className="composer-wrap" ref={wrapRef}>
      <div
        className={`composer ${expanded ? 'expanded' : ''}`}
        style={{ background: COLORS[color]?.hex || '#fffdf7' }}
      >
        {expanded && (
          <input
            className="title-input"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
          />
        )}
        <textarea
          className="content-input"
          placeholder="Take a note…"
          value={content}
          onFocus={() => setExpanded(true)}
          onChange={(e) => {
            setContent(e.target.value)
            e.target.style.height = 'auto'
            e.target.style.height = e.target.scrollHeight + 'px'
          }}
          rows={1}
        />

        {expanded && (
          <div className="composer-footer">
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, position: 'relative' }}>
              <button
                type="button"
                className={`icon-btn ${pinned ? 'active' : ''}`}
                title={pinned ? 'Unpin note' : 'Pin note'}
                onClick={() => setPinned((p) => !p)}
              >
                <Pin size={16} fill={pinned ? 'currentColor' : 'none'} />
              </button>
              <button
                type="button"
                className="icon-btn"
                title="Background color"
                onClick={() => setShowColors((s) => !s)}
              >
                <Palette size={16} />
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
                      type="button"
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

            <div className="composer-actions">
              <button type="button" className="btn-text" onClick={reset}>
                Cancel
              </button>
              <button type="button" className="btn-done" onClick={handleDone}>
                <Check size={13} style={{ marginRight: 4, verticalAlign: -2 }} />
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

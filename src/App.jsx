import { useMemo, useState } from 'react'
import { useAuth } from './context/AuthContext'
import { useNotes } from './hooks/useNotes'
import Login from './components/Login'
import Navbar from './components/Navbar'
import NoteComposer from './components/NoteComposer'
import NotesGrid from './components/NotesGrid'
import NoteEditorModal from './components/NoteEditorModal'

export default function App() {
  const { user, authLoading } = useAuth()
  const [view, setView] = useState('all') // 'all' | 'favorites'
  const [searchTerm, setSearchTerm] = useState('')
  const [activeNote, setActiveNote] = useState(null)

  const {
    notes,
    loading,
    createNote,
    updateNote,
    deleteNote,
    togglePin,
    toggleFavorite,
  } = useNotes(view)

  const filteredNotes = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    if (!term) return notes
    return notes.filter(
      (n) =>
        n.title?.toLowerCase().includes(term) ||
        n.content?.toLowerCase().includes(term)
    )
  }, [notes, searchTerm])

  if (authLoading) {
    return (
      <div className="loading-screen">
        <div className="spinner" />
        <span>Loading Corkboard…</span>
      </div>
    )
  }

  if (!user) {
    return <Login />
  }

  return (
    <div className="app-shell">
      <Navbar
        view={view}
        onViewChange={(v) => {
          setView(v)
          setActiveNote(null)
        }}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />

      <main className="main-content">
        {view === 'all' && <NoteComposer onCreate={createNote} />}

        <h2 className="section-title">
          {view === 'favorites' ? 'Favorites' : 'All notes'}
        </h2>

        {loading ? (
          <div className="loading-screen" style={{ minHeight: '30vh' }}>
            <div className="spinner" />
          </div>
        ) : (
          <NotesGrid
            notes={filteredNotes}
            view={view}
            hasSearch={!!searchTerm.trim()}
            onTogglePin={togglePin}
            onToggleFavorite={toggleFavorite}
            onDelete={deleteNote}
            onOpen={setActiveNote}
          />
        )}
      </main>

      {activeNote && (
        <NoteEditorModal
          note={activeNote}
          onClose={() => setActiveNote(null)}
          onSave={updateNote}
          onDelete={deleteNote}
          onTogglePin={togglePin}
          onToggleFavorite={toggleFavorite}
        />
      )}
    </div>
  )
}

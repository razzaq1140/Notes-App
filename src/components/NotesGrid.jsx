import { NotebookPen, SearchX, Star } from 'lucide-react'
import NoteCard from './NoteCard'

export default function NotesGrid({ notes, view, hasSearch, ...actions }) {
  if (notes.length === 0) {
    return <EmptyState view={view} hasSearch={hasSearch} />
  }

  return (
    <div className="notes-columns">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} {...actions} />
      ))}
    </div>
  )
}

function EmptyState({ view, hasSearch }) {
  if (hasSearch) {
    return (
      <div className="empty-state">
        <SearchX size={40} strokeWidth={1.4} />
        <h3>No matches</h3>
        <p>Try a different search term.</p>
      </div>
    )
  }

  if (view === 'favorites') {
    return (
      <div className="empty-state">
        <Star size={40} strokeWidth={1.4} />
        <h3>No favorites yet</h3>
        <p>Star a note to pin it here.</p>
      </div>
    )
  }

  return (
    <div className="empty-state">
      <NotebookPen size={40} strokeWidth={1.4} />
      <h3>Your board is empty</h3>
      <p>Write your first note above.</p>
    </div>
  )
}

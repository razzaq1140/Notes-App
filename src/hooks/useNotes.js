import { useEffect, useState } from 'react'
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore'
import { db } from '../firebase'
import { useAuth } from '../context/AuthContext'

const NOTES_COLLECTION = 'notes'

// filterMode: 'all' | 'favorites'
export function useNotes(filterMode = 'all') {
  const { user } = useAuth()
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!user) {
      setNotes([])
      setLoading(false)
      return
    }

    setLoading(true)

    // Base constraints: only this user's notes, pinned first, newest first.
    // This is where Firestore's `where` clause scopes data per-user, and
    // `orderBy` does the multi-field sort (pinned desc, then createdAt desc).
    const constraints = [where('uid', '==', user.uid)]

    if (filterMode === 'favorites') {
      constraints.push(where('favorite', '==', true))
    }

    constraints.push(orderBy('pinned', 'desc'), orderBy('createdAt', 'desc'))

    const notesQuery = query(collection(db, NOTES_COLLECTION), ...constraints)

    const unsubscribe = onSnapshot(
      notesQuery,
      (snapshot) => {
        const results = snapshot.docs.map((docSnap) => ({
          id: docSnap.id,
          ...docSnap.data(),
        }))
        setNotes(results)
        setLoading(false)
      },
      (err) => {
        console.error('Notes subscription error:', err)
        setError(err)
        setLoading(false)
      }
    )

    return unsubscribe
  }, [user, filterMode])

  const createNote = async ({ title, content, color }) => {
    if (!user) return
    await addDoc(collection(db, NOTES_COLLECTION), {
      uid: user.uid,
      title: title || '',
      content: content || '',
      color: color || 'default',
      pinned: false,
      favorite: false,
      // serverTimestamp() lets Firestore stamp the write time on the server,
      // avoiding clock-skew issues from the client's local clock.
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
  }

  const updateNote = async (id, changes) => {
    await updateDoc(doc(db, NOTES_COLLECTION, id), {
      ...changes,
      updatedAt: serverTimestamp(),
    })
  }

  const deleteNote = async (id) => {
    await deleteDoc(doc(db, NOTES_COLLECTION, id))
  }

  const togglePin = (note) => updateNote(note.id, { pinned: !note.pinned })
  const toggleFavorite = (note) =>
    updateNote(note.id, { favorite: !note.favorite })

  return {
    notes,
    loading,
    error,
    createNote,
    updateNote,
    deleteNote,
    togglePin,
    toggleFavorite,
  }
}

# Corkboard — A Google Keep–style Notes App

A complete React + Firebase notes app: email/password + Google login, create/edit/delete
notes, search, favorites, pinning, and server-side timestamps — all backed by Firestore.

## Features

- **Login** — Email/password and Google sign-in via Firebase Auth
- **Create / Edit / Delete notes** — Realtime sync with Firestore
- **Search** — Instant client-side search over title + content
- **Favorite** — Star any note; a dedicated Favorites tab filters with `where()`
- **Pin** — Pinned notes always float to the top via `orderBy()`
- **Timestamp** — Every note is stamped with Firestore's `serverTimestamp()`

## Tech stack

- React 18 + Vite
- Firebase 10 (Auth + Firestore, modular SDK)
- Plain CSS (no framework) — a warm "corkboard & paper" design system
- [lucide-react](https://lucide.dev) icons

## 1. Firebase project setup

1. Go to the [Firebase console](https://console.firebase.google.com/) → **Add project**.
2. Inside your project, click **Build → Authentication → Get started**.
   - Enable the **Email/Password** provider.
   - Enable the **Google** provider.
3. Click **Build → Firestore Database → Create database** (start in production mode).
4. Go to **Project settings → General → Your apps → Add app → Web (`</>`)**.
   Copy the `firebaseConfig` object it gives you.

## 2. Configure the app

Open `src/firebase.js` and replace the placeholder values with your project's config:

```js
const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_PROJECT_ID.firebaseapp.com',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_PROJECT_ID.appspot.com',
  messagingSenderId: 'YOUR_SENDER_ID',
  appId: 'YOUR_APP_ID',
}
```

## 3. Deploy Firestore security rules

This repo includes `firestore.rules`, which restricts every note so only its
owner (`uid`) can read, update, or delete it. Deploy it with the Firebase CLI:

```bash
npm install -g firebase-tools
firebase login
firebase init firestore   # point it at this project, keep the existing rules file
firebase deploy --only firestore:rules
```

(Or paste the contents of `firestore.rules` into **Firestore → Rules** in the console.)

## 4. Create the composite indexes

The app queries with **both** `where()` and multiple `orderBy()` calls, which
Firestore requires a composite index for:

```js
where('uid', '==', user.uid)
orderBy('pinned', 'desc')
orderBy('createdAt', 'desc')
```

and, for the Favorites tab:

```js
where('uid', '==', user.uid)
where('favorite', '==', true)
orderBy('pinned', 'desc')
orderBy('createdAt', 'desc')
```

The easiest path: run the app, open the Favorites tab and create a note — Firestore
will throw an error in the browser console containing a direct link that
auto-creates the missing index. Click it, wait ~1 minute, and reload.

## 5. Install and run

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`.

## Project structure

```
src/
  firebase.js               # Firebase app/auth/firestore initialization
  colors.js                 # Note color palette
  context/AuthContext.jsx   # Auth state + login/register/logout
  hooks/useNotes.js         # All Firestore reads/writes (where, orderBy, serverTimestamp)
  utils/formatDate.js       # Relative timestamp formatting
  components/
    Login.jsx               # Auth screen (email/password + Google)
    Navbar.jsx               # Brand, search, All/Favorites tabs, user menu
    NoteComposer.jsx         # "Take a note…" input that expands on focus
    NoteCard.jsx             # Single note tile (pin/favorite/delete)
    NotesGrid.jsx            # Masonry grid + empty states
    NoteEditorModal.jsx      # Full-note edit modal
  App.jsx                    # Wires everything together
```

## Where each "Learn" topic shows up

- **Firestore Query** — `src/hooks/useNotes.js`, the `query(collection(db, 'notes'), ...)` call
- **`orderBy`** — pinned notes first, then newest first: `orderBy('pinned', 'desc'), orderBy('createdAt', 'desc')`
- **`where`** — scoping notes to the signed-in user (`where('uid', '==', user.uid)`) and the Favorites filter (`where('favorite', '==', true)`)
- **`serverTimestamp()`** — stamped on both `createdAt` and `updatedAt` whenever a note is created or edited

## Notes on the search feature

Firestore doesn't support native full-text search, so search here is done
client-side over the notes already synced for the current view (fast, since
notes are already in memory via `onSnapshot`). For large note collections
you'd typically pair Firestore with a dedicated search service like Algolia
or Typesense.

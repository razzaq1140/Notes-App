// src/firebase.js
// Initializes Firebase App, Auth, and Firestore.
// Replace the config values below with your own Firebase project's config.
// Get these from: Firebase Console -> Project Settings -> General -> Your apps -> SDK setup

import { initializeApp } from 'firebase/app'
import {
  getAuth,
  GoogleAuthProvider,
} from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyC3h6QPxr-itEL3C88ZSR4nLDgubMo6ziI",
  authDomain: "react-js-practice-6ff6f.firebaseapp.com",
  projectId: "react-js-practice-6ff6f",
  storageBucket: "react-js-practice-6ff6f.firebasestorage.app",
  messagingSenderId: "394278581753",
  appId: "1:394278581753:web:0a6f15df877d0592def928",
  measurementId: "G-0G1GXV4QGM"
};

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)
export const googleProvider = new GoogleAuthProvider()

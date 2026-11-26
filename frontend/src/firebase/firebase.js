
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
    apiKey: "AIzaSyDMGvprUdg_49w8P8vG0S7AFMAs6SQYs0s",
    authDomain: "school-website-617fa.firebaseapp.com",
    projectId: "school-website-617fa",
    storageBucket: "school-website-617fa.firebasestorage.app",
    messagingSenderId: "156565348588",
    appId: "1:156565348588:web:a95bdff65c9a62d40545c9"
}

const app = initializeApp(firebaseConfig)

export const db = getFirestore(app)
export const auth = getAuth(app)

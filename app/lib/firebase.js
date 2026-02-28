// Firebase configuration and initialization...!

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; // for authentication
import { getFirestore } from "firebase/firestore"; // for firestore database

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBKLbQTs35Fd91L0eMRXkZXgIj2gxm2oLg",
  authDomain: "ai-medik-app.firebaseapp.com",
  projectId: "ai-medik-app",
  storageBucket: "ai-medik-app.firebasestorage.app",
  messagingSenderId: "1062730428948",
  appId: "1:1062730428948:web:3f750153a38b65a9d36d01"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Authentication
const auth = getAuth(app);

// Database
const db = getFirestore(app);

export { app, auth, db };
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// YOUR Firebase configuration (from Step 2)
const firebaseConfig = {
  apiKey: "AIzaSyA50arUmQyq2Qq-PswmCauEqHt9ytKnFxQ",
  authDomain: "retro-game-archive-e8567.firebaseapp.com",
  projectId: "retro-game-archive-e8567",
  storageBucket: "retro-game-archive-e8567.firebasestorage.app",
  messagingSenderId: "322556103748",
  appId: "1:322556103748:web:6b786aaa21251d7dcf8011"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore (database)
export const db = getFirestore(app);

// Initialize Auth
export const auth = getAuth(app);
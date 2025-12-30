import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
const firebaseConfig = {
  apiKey: "AIzaSyA50arUmQyq2Qq-PswmCauEqHt9ytKnFxQ",
  authDomain: "retro-game-archive-e8567.firebaseapp.com",
  projectId: "retro-game-archive-e8567",
  storageBucket: "retro-game-archive-e8567.firebasestorage.app",
  messagingSenderId: "322556103748",
  appId: "1:322556103748:web:6b786aaa21251d7dcf8011"
};
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
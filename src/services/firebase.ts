// firebase.ts
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Replace with your Firebase web config:
const firebaseConfig = {
  apiKey: "AIzaSyDEzq8blzL2Pdjs39wX_RPgDnnBV-sFbKw",
  authDomain: "todoapp-86127.firebaseapp.com",
  projectId: "todoapp-86127",
  storageBucket: "todoapp-86127.firebasestorage.app",
  messagingSenderId: "394449623724",
  appId: "1:394449623724:web:17bc9e78cc2ef98226dd09",
  measurementId: "G-HLD45R37C7"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

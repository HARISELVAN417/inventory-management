import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyCQwAczQ0_Dlt7R1iAlvUXu1Htqzs2Mjvs",
  authDomain: "inventory-1f197.firebaseapp.com",
  projectId: "inventory-1f197",
  storageBucket: "inventory-1f197.firebasestorage.app",
  messagingSenderId: "953112171446",
  appId: "1:953112171446:web:4ae9746a1565d41d89a717",
  measurementId: "G-SHL1WCESVG",
  databaseURL: "https://inventory-1f197-default-rtdb.firebaseio.com"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const database = getDatabase(app);

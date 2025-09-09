import { initializeApp, getApps } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBkrAGjscjtWrzJJpOWC15x_JCzoTkaWa8",
  authDomain: "banconodejs.firebaseapp.com",
  projectId: "banconodejs",
  storageBucket: "banconodejs.firebasestorage.app",
  messagingSenderId: "239775965818",
  appId: "1:239775965818:web:ea7d041d9bfdbabc46d1c3",
  measurementId: "G-SLF24951LB"
};

// Evita reinicialização em hot-reload (nodemon)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const db = getDatabase(app);


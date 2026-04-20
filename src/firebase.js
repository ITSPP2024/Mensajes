// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getFirestore } from "firebase/firestore"; // ✅ FALTABA ESTO

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAdEGVecb7jPO1gHMYIGJcbVHXjmcHLQTM",
  authDomain: "mensajes-3e7f4.firebaseapp.com",
  projectId: "mensajes-3e7f4",
  storageBucket: "mensajes-3e7f4.firebasestorage.app",
  messagingSenderId: "686363915287",
  appId: "1:686363915287:web:0d5b5521d3a304a8c5d852",
  measurementId: "G-BLQG3GD8YK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);
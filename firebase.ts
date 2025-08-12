// firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDS6Q6M2jFR0lCZTquq-KO2hRsgxpKn0sc",
  authDomain: "map-app-22819.firebaseapp.com",
  projectId: "map-app-22819",
  storageBucket: "map-app-22819.appspot.com", // Corrected storageBucket domain
  messagingSenderId: "1016884793075",
  appId: "1:1016884793075:web:81f5c45b47ea96b1c0f186"
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Initialize Firestore database
const db = getFirestore(app);

export { db };

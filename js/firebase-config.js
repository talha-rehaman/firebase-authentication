// Firebase SDK CDN se import (plain HTML ke liye yehi sahi tareeqa hai)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Aapki Firebase project config
const firebaseConfig = {
  apiKey: "AIzaSyBPnStgJGob-XqporlVaQpaX1NG6dS7Abs",
  authDomain: "trainingweb-ba701.firebaseapp.com",
  databaseURL: "https://trainingweb-ba701-default-rtdb.firebaseio.com",
  projectId: "trainingweb-ba701",
  storageBucket: "trainingweb-ba701.firebasestorage.app",
  messagingSenderId: "1097282850705",
  appId: "1:1097282850705:web:a3cc5e6470b24deb931430",
  measurementId: "G-F1FY082J7X"
};

// Firebase initialize karna
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Export karna taake dusri files (signup.js, login.js) mein use ho sake
export { auth, db };
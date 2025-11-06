// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBO6LM44oFf-UYXyce1-O0M42FicqjuJIw",
  authDomain: "input-nilai-mahasiswa-426f7.firebaseapp.com",
  projectId: "input-nilai-mahasiswa-426f7",
  storageBucket: "input-nilai-mahasiswa-426f7.firebasestorage.app",
  messagingSenderId: "170579577071",
  appId: "1:170579577071:web:872e96bfe23d8af3a7731a",
  measurementId: "G-SFCR4GP6XS"
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

console.log("✅ Firebase terkoneksi");

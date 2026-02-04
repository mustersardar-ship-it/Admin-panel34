// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDeMilhAFzps2obP9bSfV05ONP3tjNzNqU",
  authDomain: "arabul-7dd3a.firebaseapp.com",
  databaseURL: "https://arabul-7dd3a-default-rtdb.firebaseio.com",
  projectId: "arabul-7dd3a",
  storageBucket: "arabul-7dd3a.firebasestorage.app",
  messagingSenderId: "989816781920",
  appId: "1:989816781920:web:48bc906e1d7c3f6e121705",
  measurementId: "G-DYQ8NMDDSK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };
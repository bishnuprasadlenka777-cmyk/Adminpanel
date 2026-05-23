// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyC5w0Hsfh4OgZmohuDgWph3l1SbIjZiSjE",
  authDomain: "sensi-c22ff.firebaseapp.com",
  databaseURL: "https://sensi-c22ff-default-rtdb.firebaseio.com",
  projectId: "sensi-c22ff",
  storageBucket: "sensi-c22ff.firebasestorage.app",
  messagingSenderId: "199404605672",
  appId: "1:199404605672:web:f074fa67d5470fb930b95d",
  measurementId: "G-KGTY96RBJ7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };
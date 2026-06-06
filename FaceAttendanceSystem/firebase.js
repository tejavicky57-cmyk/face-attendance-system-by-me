import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBF4YhYHANKb2WpqGygQSCjg8Cl3bMiENQ",
  authDomain: "faceattendencesystem-afb7a.firebaseapp.com",
  projectId: "faceattendencesystem-afb7a",
  storageBucket: "faceattendencesystem-afb7a.firebasestorage.app",
  messagingSenderId: "999103581812",
  appId: "1:999103581812:web:83634a1fee47427ac8cb21"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export { db };
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  "projectId": "fintrack-lite-hn7v1",
  "appId": "1:845571405661:web:cba182fe6142b534b95ab4",
  "storageBucket": "fintrack-lite-hn7v1.firebasestorage.app",
  "apiKey": "AIzaSyCltCNA0BrGimTULhgspOTFwlNQi5RCn2M",
  "authDomain": "fintrack-lite-hn7v1.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "845571405661"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };

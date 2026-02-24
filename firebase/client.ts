import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDF4CBHGc-DTvv26V3_d1oSWIQBlDJvek8",
  authDomain: "PrepWise-b4896.firebaseapp.com",
  projectId: "PrepWiseb4896",
  storageBucket: "PrepWiseb4896.firebasestorage.app",
  messagingSenderId: "207438308475",
  appId: "1:207438308475:web:879afefe76db1c2c212ede",
  measurementId: "G-7LCT2K54JR"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
// const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const db = getFirestore(app);

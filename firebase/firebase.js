// firebase.js
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getFirestore } from "firebase/firestore";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyD1AqLsgLJPBHU6biokybzPZNqRprV7phk",
  authDomain: "touristguideapp2-a0bcc.firebaseapp.com",
  projectId: "touristguideapp2-a0bcc",
  storageBucket: "touristguideapp2-a0bcc.appspot.com",
  messagingSenderId: "662531034165",
  appId: "1:662531034165:web:ea25ec1ba19efa00ecf57c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth with AsyncStorage persistence
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

// Firestore
export const db = getFirestore(app);

export default app;

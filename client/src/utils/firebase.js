
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "aiproject-e37bd.firebaseapp.com",
  projectId: "aiproject-e37bd",
  storageBucket: "aiproject-e37bd.firebasestorage.app",
  messagingSenderId: "164282701358",
  appId: "1:164282701358:web:a93c0b1a8711288cf6b1bf"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth , provider}
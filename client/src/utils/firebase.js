

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "interviewai-2234a.firebaseapp.com",
  projectId: "interviewai-2234a",
  storageBucket: "interviewai-2234a.firebasestorage.app",
  messagingSenderId: "517476593131",
  appId: "1:517476593131:web:0450536096a4542b467dae"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app)

const provider = new GoogleAuthProvider()
export {auth, provider}
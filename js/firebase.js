// Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";

import {
    getAuth,
    GoogleAuthProvider,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    sendPasswordResetEmail,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
import {
    getFirestore
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";
// Your Firebase Configuration
const firebaseConfig = {

    apiKey: "AIzaSyCcUo2Ej1j15TbayXFHsON_YJ5a4tSnXww",
  authDomain: "sara-ai-ee29a.firebaseapp.com",
  projectId: "sara-ai-ee29a",
  storageBucket: "sara-ai-ee29a.firebasestorage.app",
  messagingSenderId: "443998268329",
  appId: "1:443998268329:web:df2c8f5779dff676cc72b8",
};


// Initialize Firebase

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const db = getFirestore(app);

const provider = new GoogleAuthProvider();

export { auth, db, provider };
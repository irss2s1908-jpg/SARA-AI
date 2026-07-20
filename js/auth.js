import { auth,db } from "./firebase.js";
import {
    doc,
    setDoc
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
// Login Form
const loginForm = document.getElementById("loginForm");

if (loginForm) {

loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;

    const password = document.getElementById("password").value;

    try {

        await signInWithEmailAndPassword(auth, email, password);

        alert("Login Successful!");

        window.location.href = "dashboard.html";

    } catch (error) {

        alert(error.message);

    }

});

// Google Login
const googleBtn = document.getElementById("googleLogin");

googleBtn.addEventListener("click", async () => {

    const provider = new GoogleAuthProvider();

    try {

        await signInWithPopup(auth, provider);

        alert("Google Login Successful!");

        window.location.href = "dashboard.html";

    } catch (error) {

        alert(error.message);

    }

});
}
// ===============================
// SIGN UP
// ===============================

const signupForm = document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const email = document.getElementById("email").value;

        const password = document.getElementById("password").value;

        try {

            const userCredential = await createUserWithEmailAndPassword(
    auth,
    email,
    password
);

const user = userCredential.user;

const fullName = document.getElementById("fullName").value;
const department = document.getElementById("department").value;
const year = document.getElementById("year").value;

await setDoc(doc(db, "users", user.uid), {

    uid: user.uid,
    name: fullName,
    email: email,
    department: department,
    year: year

});
            alert("Account Created Successfully!");

            window.location.href = "login.html";

        }

        catch(error){

            alert(error.message);

        }

    });

}
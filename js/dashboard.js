import { auth,db } from "./firebase.js";
import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

const emailText = document.getElementById("userEmail");

const logoutBtn = document.getElementById("logoutBtn");

// Check login status
onAuthStateChanged(auth, async (user) => {

    if (user) {

        const docRef = doc(db, "users", user.uid);

        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {

            const data = docSnap.data();

            document.getElementById("welcomeText").innerHTML =
                "👋 Welcome " + data.name;

            document.getElementById("userEmail").innerHTML =
                "📧 " + data.email;

            document.getElementById("userDepartment").innerHTML =
                "🏛️ Department: " + data.department;

            document.getElementById("userYear").innerHTML =
                "🎓 Year: " + data.year;

        }

    } else {

        window.location.href = "login.html";

    }

});

// Logout

logoutBtn.addEventListener("click",async()=>{

    await signOut(auth);

    window.location.href="login.html";

});
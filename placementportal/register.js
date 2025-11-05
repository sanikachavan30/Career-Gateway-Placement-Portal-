// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.0/firebase-app.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.9.0/firebase-auth.js";
import { getDatabase, ref, set } from "https://www.gstatic.com/firebasejs/11.9.0/firebase-database.js";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAQuv_1vT-mR3_29jI_dzy90d8N-t4pZqw",
    authDomain: "login-54d76.firebaseapp.com",
    projectId: "login-54d76",
    storageBucket: "login-54d76.firebasestorage.app",
    messagingSenderId: "534321298945",
    appId: "1:534321298945:web:a4476a7375f1e3b589ca00",
    databaseURL: "https://login-54d76-default-rtdb.firebaseio.com/"
};

// Initialize Firebase
//const app = initializeApp(firebaseConfig);
// Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const auth = getAuth(app);
// const db = getDatabase(app);


// //submit button
// const submit = document.getElementById('submit');
// submit.addEventListener("click", function(event){
//     event.preventDefault()

//     //inputs
//     const email = document.getElementById('email').value;
//     const password = document.getElementById('password').value;

//     createUserWithEmailAndPassword(auth, email, password)
//         .then((userCredential) => {
//             // Signed up
//             const user = userCredential.user;

//             // Save user to Realtime Database
//             set(ref(db, 'users/' + user.uid), {
//                 email: user.email,
//                 createdAt: new Date().toISOString()
//             });

//             alert("Creating Account..")
//             // ...
//         })
//         .catch((error) => {
//             const errorCode = error.code;
//             const errorMessage = error.message;
//             alert(errorMessage)
//             // ..
//         });
// })
//Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);
//Submit handler
document.getElementById('signup-form').addEventListener('submit', function (event) {
    event.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    if (!email || !password) {
        alert("Please fill out both fields.");
        return;
    }

    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            const user = userCredential.user;

            // Save user info to Realtime Database
            set(ref(db, 'users/' + user.uid), {
                email: user.email,
                createdAt: new Date().toISOString()
            });

            alert("User registered and stored in Firebase!");
            window.location.href= "student.html";
            
        })
        .catch((error) => {
            alert("Error: Data already stored.!" + error.message);
        });
});
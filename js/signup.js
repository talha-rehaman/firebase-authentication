import { auth } from "./firebase-config.js";
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const signupForm = document.getElementById("signupForm");
const errorMsg = document.getElementById("error-msg");

signupForm.addEventListener("submit", (e) => {
  e.preventDefault(); // Laravel ke form submit jaisa - page reload nahi hoga

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      // Signup successful
      console.log("User created:", userCredential.user);
      alert("Account created successfully!");
      window.location.href = "login.html";
    })
    .catch((error) => {
      // Error aayi to yahan show hogi
      errorMsg.textContent = error.message;
      errorMsg.classList.remove("d-none");
    });
});
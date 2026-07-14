import { auth } from "./firebase-config.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const loginForm = document.getElementById("loginForm");
const errorMsg = document.getElementById("error-msg");

loginForm.addEventListener("submit", (e) => {
  e.preventDefault(); // page reload rokna

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      // Login successful
      console.log("Logged in user:", userCredential.user);
      window.location.href = "dashboard.html"; // login ke baad dashboard par bhej dein
    })
    .catch((error) => {
      // Galat email/password ya koi aur error
      errorMsg.textContent = error.message;
      errorMsg.classList.remove("d-none");
    });
});
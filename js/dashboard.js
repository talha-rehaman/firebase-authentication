import { auth, db } from "./firebase-config.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { 
  collection, addDoc, query, where, onSnapshot, 
  doc, updateDoc, deleteDoc, serverTimestamp 
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const welcomeMsg = document.getElementById("welcome-msg");
const logoutBtn = document.getElementById("logoutBtn");
const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");

let currentUserId = null; // logged-in user ka UID yahan store hoga

// STEP A: Auth Check — Laravel ke middleware('auth') jaisa
onAuthStateChanged(auth, (user) => {
  if (user) {
    currentUserId = user.uid;
    welcomeMsg.textContent = "Welcome, " + user.email;
    loadTodos(); // login hote hi tasks load karo
  } else {
    window.location.href = "login.html";
  }
});

// STEP B: Logout
logoutBtn.addEventListener("click", () => {
  signOut(auth).then(() => window.location.href = "login.html");
});

// STEP C: CREATE — Naya task add karna
todoForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const text = todoInput.value.trim();
  if (text === "") return;

  await addDoc(collection(db, "todos"), {
    text: text,
    completed: false,
    userId: currentUserId,       // is task ka owner kaun hai
    createdAt: serverTimestamp()
  });

  todoInput.value = ""; // input khali kar dena
});

// STEP D: READ — Sirf current user ke tasks real-time load karna
function loadTodos() {
  const q = query(collection(db, "todos"), where("userId", "==", currentUserId));

  // onSnapshot = real-time listener, jaise hi database mein change ho, yeh auto update ho jata hai
  onSnapshot(q, (snapshot) => {
    todoList.innerHTML = ""; // list clear kar ke dobara banana

    snapshot.forEach((docSnap) => {
      const todo = docSnap.data();
      const todoId = docSnap.id;

      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";

      li.innerHTML = `
        <span style="text-decoration: ${todo.completed ? 'line-through' : 'none'}">
          ${todo.text}
        </span>
        <div>
          <button class="btn btn-sm btn-outline-success toggle-btn" data-id="${todoId}" data-status="${todo.completed}">
            ${todo.completed ? 'Undo' : 'Done'}
          </button>
          <button class="btn btn-sm btn-outline-danger delete-btn" data-id="${todoId}">
            Delete
          </button>
        </div>
      `;

      todoList.appendChild(li);
    });

    attachEventListeners(); // buttons par click events lagana
  });
}

// STEP E: UPDATE aur DELETE ke liye event listeners
function attachEventListeners() {
  // UPDATE — completed status toggle karna
  document.querySelectorAll(".toggle-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.getAttribute("data-id");
      const currentStatus = btn.getAttribute("data-status") === "true";

      const todoRef = doc(db, "todos", id);
      await updateDoc(todoRef, { completed: !currentStatus });
    });
  });

  // DELETE — task delete karna
  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.getAttribute("data-id");
      const todoRef = doc(db, "todos", id);
      await deleteDoc(todoRef);
    });
  });
}
import { auth } from "./firebase-config.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-auth.js";

const app = document.getElementById("app");

// Zaštita stranice: bez prijave te vraća na login
onAuthStateChanged(auth, (user) => {
  if (!user) {
    location.replace("login.html");
    return;
  }
  document.getElementById("user-email").textContent = user.email;
  app.hidden = false;
});

document.getElementById("logout-btn").addEventListener("click", () => signOut(auth));

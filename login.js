import { auth } from "./firebase-config.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.14.0/firebase-auth.js";

const poruka = document.getElementById("poruka");
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const tabLogin = document.getElementById("tab-login");
const tabSignup = document.getElementById("tab-signup");

const greske = {
  "auth/email-already-in-use": "Račun s tim emailom već postoji.",
  "auth/invalid-email": "Email nije ispravan.",
  "auth/weak-password": "Lozinka mora imati najmanje 6 znakova.",
  "auth/invalid-credential": "Pogrešan email ili lozinka.",
  "auth/too-many-requests": "Previše pokušaja. Pokušaj ponovo kasnije.",
  "auth/operation-not-allowed": "U Firebase konzoli uključi Email/Password prijavu."
};

// Ako je korisnik prijavljen (nakon prijave ili registracije), idi na portfolio
onAuthStateChanged(auth, (user) => {
  if (user) location.replace("portfolio.html");
});

function prikazi(prijava) {
  loginForm.hidden = !prijava;
  signupForm.hidden = prijava;
  tabLogin.classList.toggle("active", prijava);
  tabSignup.classList.toggle("active", !prijava);
  poruka.textContent = "";
}
tabLogin.addEventListener("click", () => prikazi(true));
tabSignup.addEventListener("click", () => prikazi(false));

async function posalji(e, akcija, emailId, lozinkaId) {
  e.preventDefault();
  poruka.textContent = "";
  const email = document.getElementById(emailId).value;
  const lozinka = document.getElementById(lozinkaId).value;
  try {
    await akcija(auth, email, lozinka);
  } catch (error) {
    poruka.textContent = greske[error.code] || error.message;
  }
}

loginForm.addEventListener("submit", (e) =>
  posalji(e, signInWithEmailAndPassword, "login-email", "login-password"));
signupForm.addEventListener("submit", (e) =>
  posalji(e, createUserWithEmailAndPassword, "signup-email", "signup-password"));

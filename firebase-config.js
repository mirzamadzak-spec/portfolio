import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-auth.js";



const firebaseConfig = {
  apiKey: "AIzaSyAmlc5KmL_rWqjp4NGbDQavDYBUvcVIh4g",
  authDomain: "portfolio-sa-prijavom.firebaseapp.com",
  projectId: "portfolio-sa-prijavom",
  storageBucket: "portfolio-sa-prijavom.firebasestorage.app",
  messagingSenderId: "40374208746",
  appId: "1:40374208746:web:252090305abbd60a496f93",
  measurementId: "G-H4S3PQ5LR9"
};

export const auth = getAuth(initializeApp(firebaseConfig));

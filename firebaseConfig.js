import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDwRRjPwOv2JheN_fvijJk0q4yqzJCFwP4",
  authDomain: "todolist-app-ce90d.firebaseapp.com",
  projectId: "todolist-app-ce90d",
  storageBucket: "todolist-app-ce90d.firebasestorage.app",
  messagingSenderId: "978790777324",
  appId: "1:978790777324:web:acd1987a76e5adae9280c9",
  measurementId: "G-GSNK1BT943"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

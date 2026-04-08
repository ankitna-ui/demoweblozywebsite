import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

export const firebaseConfig = {
  apiKey: "AIzaSyBLJ8c2crLM30A3j3CQNWOMvZjoKQtERF0",
  authDomain: "weblozydemo.firebaseapp.com",
  projectId: "weblozydemo",
  storageBucket: "weblozydemo.firebasestorage.app",
  messagingSenderId: "390151016468",
  appId: "1:390151016468:web:77de1357289d6ebac21701",
  databaseURL: "https://weblozydemo-default-rtdb.firebaseio.com"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = getAuth(app);

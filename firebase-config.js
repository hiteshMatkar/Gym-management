import { initializeApp } from "https://www.gstatic.com/firebasejs/11.8.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.8.1/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.8.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyACkfOjOTYztG_oUTw18CANIQ8NVt5wkj8",
  authDomain: "gymmanagementsystem-3b573.firebaseapp.com",
  projectId: "gymmanagementsystem-3b573",
  storageBucket: "gymmanagementsystem-3b573.appspot.com",
  messagingSenderId: "824522695179",
  appId: "1:824522695179:web:893559e28db80ce65f5d0e"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app); // ✅ Export auth for member.js

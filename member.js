import { db, auth } from "./firebase-config.js";
import { collection, query, where, getDocs } from "https://www.gstatic.com/firebasejs/11.8.1/firebase-firestore.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.8.1/firebase-auth.js";

const loadBills = async (uid) => {
  try {
    const q = query(collection(db, "bills"), where("memberId", "==", uid));
    const querySnapshot = await getDocs(q);
    const ul = document.getElementById("bills");

    ul.innerHTML = "";

    if (querySnapshot.empty) {
      ul.innerHTML = "<li>No bills found.</li>";
      return;
    }

    querySnapshot.forEach(doc => {
      const data = doc.data();
      const amount = data.amount;
      const date = data.date.toDate(); // Firestore Timestamp

      const li = document.createElement("li");
      li.textContent = `₹${amount} - ${date.toLocaleDateString()} ${date.toLocaleTimeString()}`;
      ul.appendChild(li);
    });
  } catch (err) {
    console.error("Error fetching bills:", err);
  }
};

window.onload = () => {
  onAuthStateChanged(auth, (user) => {
    if (user) {
      const uid = user.uid;
      loadBills(uid); // ✅ Call with actual UID
    } else {
      alert("User not logged in.");
    }
  });
};

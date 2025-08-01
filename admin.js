import { db } from "./firebase-config.js";
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/11.8.1/firebase-firestore.js";

// Updated to accept memberId
async function addMember(name, email, memberId) {
  try {
    const docRef = await addDoc(collection(db, "members"), {
      name: name,
      email: email,
      memberId: memberId,
      joined: serverTimestamp()
    });
    alert("✅ Member added with ID: " + docRef.id);
  } catch (error) {
    console.error("❌ Error adding member: ", error);
    alert("Failed to add member.");
  }
}

document.getElementById('add-member-form').addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const memberId = document.getElementById('memberId').value.trim();

  if (!name || !email || !memberId) {
    alert("Please fill out all fields: name, email, and member ID.");
    return;
  }

  addMember(name, email, memberId);
  document.getElementById('add-member-form').reset();
});

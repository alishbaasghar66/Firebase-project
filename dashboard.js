// dashboard.js
import { auth, db } from "./firebase.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const profile = document.getElementById("profile");

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "index.html";
  } else {
    const docRef = doc(db, "students", user.uid);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const data = docSnap.data();
      profile.innerHTML = `
        <p><strong>Name:</strong> ${data.fullName}</p>
        <p><strong>Timings:</strong> ${data.timings}</p>
        <p><strong>Campus:</strong> ${data.campus}</p>
        <p><strong>Teacher:</strong> ${data.teacher}</p>
        <p><strong>Course:</strong> ${data.course}</p>
        <p><strong>Email:</strong> ${data.email}</p>
      `;
    } else {
      profile.innerHTML = "<p>No registration data found.</p>";
    }
  }
});

// register.js
import { auth, db } from "./firebase.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const saveBtn = document.getElementById("saveBtn");

onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "index.html";
  } else {
    saveBtn.addEventListener("click", async () => {
      const fullName = document.getElementById("fullName").value;
      const timings = document.getElementById("timings").value;
      const campus = document.getElementById("campus").value;
      const teacher = document.getElementById("teacher").value;
      const course = document.getElementById("course").value;

      try {
        await setDoc(doc(db, "students", user.uid), {
          fullName,
          timings,
          campus,
          teacher,
          course,
          email: user.email
        });
        alert("Registration saved successfully!");
        window.location.href = "dashboard.html";
      } catch (error) {
        alert(error.message);
      }
    });
  }
});

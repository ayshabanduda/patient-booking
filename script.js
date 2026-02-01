import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.8.0/firebase-auth.js";

import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js";


const firebaseConfig = {
  apiKey: "AIzaSyAJbXkzfT95XmJfexG1QU6NWDmtlZMWVzM",
  authDomain: "patient-booking-f3622.firebaseapp.com",
  projectId: "patient-booking-f3622",
  storageBucket: "patient-booking-f3622.firebasestorage.app",
  messagingSenderId: "782067907698",
  appId: "1:782067907698:web:e526271cee24fa234b16eb"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);



window.signup = function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  createUserWithEmailAndPassword(auth, email, password)
    .then(() => {
      alert("Account Created");
      window.location.href = "login.html";
    })
    .catch(err => alert(err.message));
};



window.login = function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      window.location.href = "book.html";
    })
    .catch(err => alert(err.message));
};

window.logout = function () {
  auth.signOut().then(() => {
    window.location.href = "login.html";
  })};

window.bookAppointment = async function () {
  await addDoc(collection(db, "appointments"), {
    patient: document.getElementById("name").value,
    doctor: document.getElementById("doctor").value,
    date: document.getElementById("date").value,
    waja: document.getElementById("reason").value

  });

  alert("Appointment Booked");
  window.location.href = "appointments.html";
};



const list = document.getElementById("list");
if (list) {
  onSnapshot(collection(db, "appointments"), (snapshot) => {
    let html = "";
    snapshot.forEach(doc => {
      const d = doc.data();
      html += `<p>${d.patient} — ${d.doctor} — ${d.date}</p>
      <h1>Waja: ${d.waja}</h1>
      `;
    });
    list.innerHTML = html;
  });
}

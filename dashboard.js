import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  sendPasswordResetEmail,
  sendEmailVerification,
  signOut,
  deleteUser
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  updateDoc,
  doc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "API_KEY_KAMU",
  authDomain: "PROJECT_ID.firebaseapp.com",
  projectId: "PROJECT_ID",
  appId: "APP_ID"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const feedbackInput = document.getElementById("feedbackInput");
const feedbackList = document.getElementById("feedbackList");

onAuthStateChanged(auth, (user) => {
  if (user) {
    document.getElementById("userEmail").textContent = "Login sebagai: " + user.email;
    loadFeedback();
  } else {
    window.location.href = "index.html";
  }
});

document.getElementById("resetPasswordBtn").addEventListener("click", () => {
  const user = auth.currentUser;
  sendPasswordResetEmail(auth, user.email)
    .then(() => alert("Email reset dikirim"))
    .catch(err => alert("Gagal: " + err.message));
});

document.getElementById("resendVerificationBtn").addEventListener("click", () => {
  const user = auth.currentUser;
  sendEmailVerification(user)
    .then(() => alert("Email verifikasi dikirim"))
    .catch(err => alert("Gagal: " + err.message));
});

document.getElementById("toggleDarkModeBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

document.getElementById("deleteAccountBtn").addEventListener("click", () => {
  const user = auth.currentUser;
  deleteUser(user)
    .then(() => {
      alert("Akun dihapus");
      window.location.href = "index.html";
    })
    .catch(err => alert("Gagal: " + err.message));
});

document.getElementById("logoutBtn").addEventListener("click", () => {
  signOut(auth)
    .then(() => window.location.href = "index.html")
    .catch(err => alert("Gagal logout: " + err.message));
});

document.getElementById("kirimFeedbackBtn").addEventListener("click", async () => {
  const user = auth.currentUser;
  const message = feedbackInput.value.trim();
  if (!message) return;

  await addDoc(collection(db, "feedbacks"), {
    uid: user.uid,
    email: user.email,
    message,
    timestamp: serverTimestamp()
  });
  feedbackInput.value = "";
  loadFeedback();
});

async function loadFeedback() {
  feedbackList.innerHTML = "";
  const querySnapshot = await getDocs(collection(db, "feedbacks"));
  querySnapshot.forEach((docSnap) => {
    const data = docSnap.data();
    const li = document.createElement("li");
    li.textContent = `${data.email}: ${data.message}`;
    feedbackList.appendChild(li);
  });
}
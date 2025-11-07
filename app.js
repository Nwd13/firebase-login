import { initializeApp } from "https://www.gstatic.com/firebasejs/10.5.2/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.5.2/firebase-auth.js";

// Konfigurasi Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCJ_ls-LjJG_E4r8nKoV1efTaFmw3Y_kNw",
  authDomain: "sistemlogin-ed265.firebaseapp.com",
  projectId: "sistemlogin-ed265",
  storageBucket: "sistemlogin-ed265.appspot.com",
  messagingSenderId: "601841655910",
  appId: "1:601841655910:web:a9ecec7377dbf1373f8da7"
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Event listener
document.getElementById("loginBtn").addEventListener("click", login);
document.getElementById("registerBtn").addEventListener("click", register);

function login() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const status = document.getElementById("status");

  if (!email || !password) {
    status.innerText = "Email dan password wajib diisi.";
    status.style.color = "red";
    return;
  }

  signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      const user = userCredential.user;
      console.log("Login berhasil:", user.email);
      status.innerText = "Login berhasil!";
      status.style.color = "green";

      // Redirect ke dashboard.html
      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 1000);
    })
    .catch(error => {
      console.error("Gagal login:", error.message);
      status.innerText = "Gagal login: " + error.message;
      status.style.color = "red";
    });
}

function register() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const status = document.getElementById("status");

  if (!email || !password) {
    status.innerText = "Email dan password wajib diisi.";
    status.style.color = "red";
    return;
  }

  createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      const user = userCredential.user;
      console.log("Registrasi berhasil:", user.email);
      status.innerText = "Registrasi berhasil!";
      status.style.color = "green";
    })
    .catch(error => {
      console.error("Gagal registrasi:", error.message);
      status.innerText = "Gagal registrasi: " + error.message;
      status.style.color = "red";
    });
}
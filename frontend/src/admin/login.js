// Ambil profile admin dari localStorage
let savedProfile = JSON.parse(localStorage.getItem("adminProfile")) || null;

// Elemen DOM
const emailInput = document.querySelector('input[type="email"]');
const passwordInput = document.querySelector('input[type="password"]');
const errorMessage = document.querySelector("p");
const loginBtn = document.getElementById("loginBtn");

// Default Admin Jika Belum Ada di LocalStorage
const defaultProfile = {
  email: "admin@gmail.com",
  password: "123456",
  name: "Alex Doe",
  photo: "https://i.pravatar.cc/300"
};

// Jika belum tersimpan di storage → set default
if (!savedProfile) {
  savedProfile = defaultProfile;
  localStorage.setItem("adminProfile", JSON.stringify(savedProfile));
}

// LOGIN EVENT
loginBtn.addEventListener("click", function (e) {
  e.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  // Validasi Login
  if (email === savedProfile.email && password === savedProfile.password) {

    // Simpan session login
    localStorage.setItem("isLoggedIn", "true");

    alert("Login berhasil!");
    window.location.href = "admin_dashboard.html";
  } else {
    errorMessage.classList.remove("hidden");
    errorMessage.textContent = "Email atau password salah!";
  }
});

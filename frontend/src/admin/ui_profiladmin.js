// ==============================
// DEFAULT DATA ADMIN
// ==============================
const defaultProfile = {
  id: "ADM-001",
  name: "Alex Doe",
  email: "alex.doe@gmail.com",
  password: "123456",
  photo: "https://i.pravatar.cc/300",
};

// Ambil data dari localStorage atau pakai default
let profile = JSON.parse(localStorage.getItem("adminProfile")) || defaultProfile;


// ==============================
// ELEMENT DOM
// ==============================
const fullNameInput = document.getElementById("fullName");
const emailInput = document.getElementById("email");
const newPasswordInput = document.getElementById("newPassword");
const confirmPasswordInput = document.getElementById("confirmPassword");
const profilePhoto = document.getElementById("profilePhoto");
const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");


// ==============================
// TAMPILKAN DATA PROFILE DI UI
// ==============================
fullNameInput.value = profile.name;
emailInput.value = profile.email;
profileName.textContent = profile.name;
profileEmail.textContent = profile.email;
profilePhoto.style.backgroundImage = `url('${profile.photo}')`;


// ==============================
// SIMPAN PERUBAHAN PROFILE
// ==============================
document.getElementById("formProfile").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = fullNameInput.value.trim();
  const email = emailInput.value.trim();
  const newPass = newPasswordInput.value.trim();
  const confirmPass = confirmPasswordInput.value.trim();

  if (!name || !email) return alert("Nama dan Email tidak boleh kosong!");

  if (newPass || confirmPass) {
    if (newPass !== confirmPass) {
      return alert("Password baru tidak sama!");
    }
    profile.password = newPass;
  }

  profile.name = name;
  profile.email = email;

  localStorage.setItem("adminProfile", JSON.stringify(profile));

  alert("Profil berhasil diperbarui!");
  location.reload();
});


// ==============================
// HAPUS AKUN
// ==============================
document.getElementById("btnDelete").addEventListener("click", () => {
  if (confirm("Yakin ingin menghapus akun? Aksi ini tidak bisa dibatalkan.")) {
    localStorage.removeItem("adminProfile");
    alert("Akun berhasil dihapus!");
    window.location.href = "login.html";
  }
});

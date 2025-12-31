import {
  fetchAdminProfile,
  updateAdminProfile,
  deleteAdmin,
  getAdminId,
} from "../api/admin.js";

import { requireAdminAuth } from "/src/utils/helpers.js";
requireAdminAuth();

// Proteksi halaman
if (!localStorage.getItem("adminToken")) {
  window.location.href = "/public/admin/login.html";
}

<<<<<<< HEAD

// ========================
// LOAD DATA ADMIN
// ========================
let adminData = null;

async function loadProfile() {
  try {
    adminData = await fetchAdminProfile();

    document.getElementById("profileName").textContent = adminData.nama;
    document.getElementById("profileEmail").textContent = adminData.email;
    document.getElementById("fullName").value = adminData.nama;
    document.getElementById("email").value = adminData.email;
    document.getElementById("adminId").textContent = adminData.id;
  } catch (err) {
    alert("Gagal memuat data admin!");
    console.error(err);
  }
}

loadProfile();

=======
// ========================
// LOAD DATA ADMIN
// ========================
let adminData = null;

async function loadProfile() {
  try {
    adminData = await fetchAdminProfile();

    document.getElementById("profileName").textContent = adminData.nama;
    document.getElementById("profileEmail").textContent = adminData.email;
    document.getElementById("fullName").value = adminData.nama;
    document.getElementById("email").value = adminData.email;
    document.getElementById("adminId").textContent = adminData.id;
  } catch (err) {
    alert("Gagal memuat data admin!");
    console.error(err);
  }
}

loadProfile();

>>>>>>> integrate-fe-be-jihan
// ========================
// UPDATE PROFIL
// ========================
document.getElementById("formProfile").addEventListener("submit", async (e) => {
  e.preventDefault();

  const nama = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const newPass = document.getElementById("newPassword").value.trim();
  const confirmPass = document.getElementById("confirmPassword").value.trim();

  if (!nama || !email) return alert("Nama dan email wajib diisi");

  if (newPass && newPass !== confirmPass) {
    return alert("Password baru tidak sama!");
  }

  try {
    const payload = { nama, email };
    if (newPass) payload.password = newPass;

    await updateAdminProfile(payload);

    alert("Profil berhasil diperbarui!");
    location.reload();
  } catch (err) {
    alert(err.message);
  }
});

// ========================
// DELETE ADMIN
// ========================
document.getElementById("btnDelete").addEventListener("click", async () => {
  if (!confirm("Yakin ingin menghapus akun?")) return;

  try {
    await deleteAdmin();
    alert("Akun berhasil dihapus");

    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminId");

    window.location.href = "/public/admin/login.html";
  } catch (err) {
    alert("Gagal menghapus akun");
  }
});
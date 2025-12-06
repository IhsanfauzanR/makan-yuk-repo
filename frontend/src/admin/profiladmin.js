
  // =============================
  // Aksi Cepat - Modal Password
  // =============================
  const passwordModal = document.getElementById("passwordModal");
  const btnOpenPasswordModal = document.getElementById("btnOpenPasswordModal");
  const btnCloseModal = document.getElementById("btnCloseModal");
  const btnSavePassword = document.getElementById("btnSavePassword");

  // Buka modal
  btnOpenPasswordModal.addEventListener("click", () => {
    passwordModal.classList.remove("hidden");
  });

  // Tutup modal
  btnCloseModal.addEventListener("click", () => {
    passwordModal.classList.add("hidden");
  });

  // SIMPAN PASSWORD
  btnSavePassword.addEventListener("click", () => {
    const oldPass = document.getElementById("oldPass").value;
    const newPass = document.getElementById("newPass").value;
    const confirmPass = document.getElementById("confirmPass").value;

    if (oldPass !== profile.password) {
      alert("Password lama salah!");
      return;
    }

    if (newPass.length < 4) {
      alert("Password baru minimal 4 karakter!");
      return;
    }

    if (newPass !== confirmPass) {
      alert("Konfirmasi password tidak cocok!");
      return;
    }

    // UPDATE LOCAL STORAGE
    profile.password = newPass;
    localStorage.setItem("adminProfile", JSON.stringify(profile));

    alert("Password berhasil diperbarui!");
    passwordModal.classList.add("hidden");

    // Reset field
    document.getElementById("oldPass").value = "";
    document.getElementById("newPass").value = "";
    document.getElementById("confirmPass").value = "";
  });


document.getElementById("formProfile").addEventListener("submit", (e) => {
      e.preventDefault();

      const name = fullName.value.trim();
      const email = email.value.trim();
      const pass = newPassword.value.trim();
      const confirm = confirmPassword.value.trim();

      if (!name || !email) return alert("Nama & Email tidak boleh kosong");

      if (pass || confirm) {
        if (pass !== confirm) return alert("Password tidak sama!");
        profile.password = pass;
      }

      profile.name = name;
      profile.email = email;

      localStorage.setItem("adminProfile", JSON.stringify(profile));

      alert("Profil berhasil diperbarui!");
      location.reload();
    });

    // DELETE ACCOUNT
    document.getElementById("btnDelete").addEventListener("click", () => {
      if (confirm("Yakin ingin menghapus akun?")) {
        localStorage.removeItem("adminProfile");
        alert("Akun berhasil dihapus");
        window.location.href = "login.html";
      }
    });

    // BACK
    document.getElementById("btnBack").onclick = () => {
      window.location.href = "admin_dashboard.html";
    };
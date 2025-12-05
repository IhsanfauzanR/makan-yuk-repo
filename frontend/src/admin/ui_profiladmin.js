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
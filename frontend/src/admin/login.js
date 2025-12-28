// src/admin/login.js
import { loginAdmin } from "../api/admin/loginAdmin.js";

document
  .getElementById("loginBtn")
  .addEventListener("click", async function (e) {
    e.preventDefault();

    const email = document.querySelector("input[type='email']").value;
    const password = document.querySelector("input[type='password']").value;

    if (!email || !password) {
      alert("Email dan password wajib diisi.");
      return;
    }

    try {
      const data = await loginAdmin({ email, password });

      // Simpan token & adminId
      localStorage.setItem("adminToken", data.token);
      localStorage.setItem("adminId", data.admin.id);

      // Redirect
      window.location.href = "/public/admin/admin_dashboard.html";
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  });

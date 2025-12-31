<<<<<<< HEAD
<<<<<<< HEAD
// src/admin/login.js
import { loginAdmin } from "../api/login.js";
=======
// src/admin/login.js
import { loginAdmin } from "../api/admin/loginAdmin.js";
>>>>>>> adjustment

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
<<<<<<< HEAD
=======
document.getElementById("loginBtn").addEventListener("click", async function (e) {
    e.preventDefault(); // ⬅️ WAJIB

    const email = document.querySelector("input[type='email']").value;
    const password = document.querySelector("input[type='password']").value;

    if (!email || !password) {
        alert("Email dan password wajib diisi.");
        return;
    }

    try {
        const res = await fetch("http://localhost:5000/admin/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ email, password }),
        });

        const data = await res.json();

        if (!res.ok) {
            alert(data.error || "Login gagal!");
            return;
        }

        // Simpan token & adminId
        localStorage.setItem("adminToken", data.data.token);
        localStorage.setItem("adminId", data.data.admin.id);

        // Redirect ke dashboard admin
        window.location.href = "/public/admin/admin_dashboard.html";

    } catch (err) {
        console.error(err);
        alert("Terjadi kesalahan server.");
    }
});
>>>>>>> integrate-fe-be-jihan
=======
>>>>>>> adjustment

// /src/admin/admindashboard.js
import { requireAdminAuth } from "/src/utils/helpers.js";
requireAdminAuth();

const avatar = document.getElementById("adminAvatar");
const dropdown = document.getElementById("profileDropdown");

let timer;

avatar.addEventListener("mouseenter", () => {
  timer = setTimeout(() => dropdown.classList.remove("hidden"), 200);
});

avatar.addEventListener("mouseleave", () => clearTimeout(timer));
dropdown.addEventListener("mouseenter", () => clearTimeout(timer));
dropdown.addEventListener("mouseleave", () => dropdown.classList.add("hidden"));

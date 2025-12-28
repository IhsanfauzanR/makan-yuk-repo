// src/admin/kelolaaboutus.js
import { requireAdminAuth } from "/src/utils/helpers.js";
import { fetchInformasi, updateInformasi } from "../api/admin/aboutUsAdmin.js";

requireAdminAuth();

// DROPDOWN PROFIL
const avatar = document.getElementById("adminAvatar");
const dropdown = document.getElementById("profileDropdown");

let dropdownTimer;
avatar.addEventListener("mouseenter", () => {
  dropdownTimer = setTimeout(() => dropdown.classList.remove("hidden"), 200);
});
avatar.addEventListener("mouseleave", () => clearTimeout(dropdownTimer));
dropdown.addEventListener("mouseenter", () => clearTimeout(dropdownTimer));
dropdown.addEventListener("mouseleave", () => dropdown.classList.add("hidden"));

// ELEMENT FORM
const form = document.getElementById("formInformasi");
const logoInput = document.getElementById("logoFile");
const favIconInput = document.getElementById("favIconFile");

const jamBukaInput = document.getElementById("jamBuka");
const visiInput = document.getElementById("visi");
const misiInput = document.getElementById("misi");
const latarInput = document.getElementById("latarBelakang");

// PREVIEW TEXT
const previewJamBuka = document.getElementById("previewJamBuka");
const previewVisi = document.getElementById("previewVisi");
const previewMisi = document.getElementById("previewMisi");
const previewLatar = document.getElementById("previewLatar");

// PREVIEW IMAGE
const previewLogo = document.getElementById("previewLogo");
const previewFavIcon = document.getElementById("previewFavIcon");

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

// RENDER INFORMASI
async function renderInformasi({ fillForm = false } = {}) {
  try {
    const data = await fetchInformasi();

    // PREVIEW
    previewJamBuka.innerHTML = (data.jam_buka || "-").replace(/\n/g, "<br>");
    previewVisi.innerHTML = (data.visi || "-").replace(/\n/g, "<br>");
    previewMisi.innerHTML = (data.misi || "-").replace(/\n/g, "<br>");
    previewLatar.innerHTML = (data.latar_belakang || "-").replace(
      /\n/g,
      "<br>"
    );

    if (data.logo) {
      previewLogo.src = `${BASE_URL}${data.logo}`;
      previewLogo.classList.remove("hidden");
    } else {
      previewLogo.classList.add("hidden");
    }

    if (data.fav_icon) {
      previewFavIcon.src = `${BASE_URL}${data.fav_icon}`;
      previewFavIcon.classList.remove("hidden");
    } else {
      previewFavIcon.classList.add("hidden");
    }

    // ISI FORM (OPSIONAL)
    if (fillForm) {
      jamBukaInput.value = data.jam_buka ?? "";
      visiInput.value = data.visi ?? "";
      misiInput.value = data.misi ?? "";
      latarInput.value = data.latar_belakang ?? "";
    }
  } catch (err) {
    alert(err.message);
  }
}

// RESET FORM
function resetForm() {
  jamBukaInput.value = "";
  visiInput.value = "";
  misiInput.value = "";
  latarInput.value = "";
  logoInput.value = "";
  favIconInput.value = "";
}

// SUBMIT
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData();
  formData.append("jam_buka", jamBukaInput.value);
  formData.append("visi", visiInput.value);
  formData.append("misi", misiInput.value);
  formData.append("latar_belakang", latarInput.value);

  if (logoInput.files[0]) {
    formData.append("logo", logoInput.files[0]);
  }

  if (favIconInput.files[0]) {
    formData.append("fav_icon", favIconInput.files[0]);
  }

  try {
    await updateInformasi(formData);
    alert("Informasi berhasil diperbarui");

    await renderInformasi();
    resetForm();
  } catch (err) {
    alert(err.message);
  }
});

// INIT
document.addEventListener("DOMContentLoaded", () => {
  renderInformasi();
});

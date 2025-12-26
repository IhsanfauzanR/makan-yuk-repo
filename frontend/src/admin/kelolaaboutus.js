import { requireAdminAuth } from "/src/utils/helpers.js";
requireAdminAuth();

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const TOKEN = localStorage.getItem("adminToken");

const form = document.getElementById("formInformasi");
const logoInput = document.getElementById("logoFile");
const favIconInput = document.getElementById("favIconFile");

const previewJamBuka = document.getElementById("previewJamBuka");
const previewVisi = document.getElementById("previewVisi");
const previewMisi = document.getElementById("previewMisi");
const previewLatar = document.getElementById("previewLatar");


const jamBukaInput = document.getElementById("jamBuka");
const visiInput = document.getElementById("visi");
const misiInput = document.getElementById("misi");
const latarInput = document.getElementById("latarBelakang");

const previewLogo = document.getElementById("previewLogo");
const previewFavIcon = document.getElementById("previewFavIcon");


async function fetchInformasi({ fillForm = false } = {}) {
  const res = await fetch(`${API_BASE_URL}/admin/informasi`, {
    headers: {
      Authorization: `Bearer ${TOKEN}`,
    },
  });

  const json = await res.json();
  if (!res.ok) {
    alert(json.error || "Gagal memuat informasi");
    return;
  }

  const data = json.data;

  // =====================
  // PREVIEW (SELALU) - PERBAIKAN DI SINI
  // =====================
  previewJamBuka.innerHTML = (data.jam_buka || "-").replace(/\n/g, '<br>');
  previewVisi.innerHTML = (data.visi || "-").replace(/\n/g, '<br>');
  previewMisi.innerHTML = (data.misi || "-").replace(/\n/g, '<br>');
  previewLatar.innerHTML = (data.latar_belakang || "-").replace(/\n/g, '<br>');

    console.log("Preview Visi element:", previewVisi);
  console.log("Preview Visi innerHTML:", previewVisi.innerHTML);

  if (data.logo) {
    previewLogo.src = `${API_BASE_URL}${data.logo}`;
    previewLogo.classList.remove("hidden");
  } else {
    previewLogo.classList.add("hidden");
  }

  if (data.fav_icon) {
    previewFavIcon.src = `${API_BASE_URL}${data.fav_icon}`;
    previewFavIcon.classList.remove("hidden");
  } else {
    previewFavIcon.classList.add("hidden");
  }

  // =====================
  // FORM (OPSIONAL)
  // =====================
  if (fillForm) {
    jamBukaInput.value = data.jam_buka ?? "";
    visiInput.value = data.visi ?? "";
    misiInput.value = data.misi ?? "";
    latarInput.value = data.latar_belakang ?? "";
  }
}


function resetInformasiForm() {
  jamBukaInput.value = "";
  visiInput.value = "";
  misiInput.value = "";
  latarInput.value = "";

  // file input HARUS pakai .value
  logoInput.value = "";
  favIconInput.value = "";
}

// =====================
// SUBMIT UPDATE
// =====================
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

  const res = await fetch(`${API_BASE_URL}/admin/informasi`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${TOKEN}`,
    },
    body: formData,
  });

  const json = await res.json();

  if (!res.ok) {
    alert(json.error || "Gagal menyimpan");
    return;
  }

  alert("Informasi berhasil diperbarui");
  fetchInformasi();

    // 1️⃣ update preview (ambil dari backend)
  await fetchInformasi();

  // 2️⃣ KOSONGKAN FORM (INI YANG KURANG SELAMA INI)
  resetInformasiForm();
});



document.addEventListener("DOMContentLoaded", () => {
  fetchInformasi(); // default: fillForm = false
});
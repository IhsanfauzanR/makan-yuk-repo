const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

import { requireAdminAuth } from "/src/utils/helpers.js";
requireAdminAuth();

// =====================
// KONFIGURASI DASAR
// =====================
const BASE_URL = `${API_BASE_URL}`;
const TOKEN = localStorage.getItem("adminToken");

// =====================
// ELEMENTS
// =====================
const activeTbody = document.querySelector('tbody[data-content="active"]');
const archiveTbody = document.querySelector('tbody[data-content="archive"]');

// =====================
// AVATAR DROPDOWN
// =====================
const adminAvatar = document.getElementById("adminAvatar");
const profileDropdown = document.getElementById("profileDropdown");

adminAvatar.addEventListener("click", (e) => {
  e.stopPropagation();
  profileDropdown.classList.toggle("hidden");
});

document.addEventListener("click", (e) => {
  if (!profileDropdown.contains(e.target)) {
    profileDropdown.classList.add("hidden");
  }
});

// =====================
// TAB SWITCHING
// =====================
const tabs = document.querySelectorAll(".tab-btn");
const contents = document.querySelectorAll(".tab-content");

function activateTab(name) {
  tabs.forEach((t) => {
    if (t.dataset.tab === name) {
      t.classList.add("border-primary", "text-primary", "font-bold");
      t.classList.remove("border-transparent", "text-[#896961]");
    } else {
      t.classList.add("border-transparent", "text-[#896961]");
      t.classList.remove("border-primary", "text-primary", "font-bold");
    }
  });

  contents.forEach((c) => {
    c.style.display =
      c.dataset.content === name ? "table-row-group" : "none";
  });
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => activateTab(tab.dataset.tab));
});

activateTab("active");

// =====================
// CREATE ROW BANNER
// =====================
function createBannerRow(banner) {
  const tr = document.createElement("tr");
  tr.className = "border-t border-border-light dark:border-border-dark";
  tr.dataset.id = banner.id;

  const imageUrl = `${BASE_URL}${banner.gambar}`;
  const link = banner.tautan ?? "#";

  tr.innerHTML = `
    <td class="px-4 py-2">
      <div class="bg-center bg-cover rounded-lg w-10 h-10"
           style="background-image:url('${imageUrl}')"></div>
    </td>

    <td class="px-4 py-2 text-sm">${banner.judul}</td>

    <td class="px-4 py-2">
      <span class="min-w-[84px] rounded-full px-4 py-1 text-sm ${
        banner.isAktif
          ? "bg-green-100 text-green-800"
          : "bg-gray-200 text-gray-800"
      }">
        ${banner.isAktif ? "Aktif" : "Arsip"}
      </span>
    </td>

    <td class="px-4 py-2 text-sm font-bold">
      ${
        link === "#"
          ? "-"
          : `<a href="${link}" target="_blank" class="hover:text-primary">Lihat</a>`
      }
    </td>

    <td class="px-4 py-2 text-sm font-bold flex gap-3">
      ${
        banner.isAktif
          ? `<button class="btn-deactivate text-red-500 hover:underline">Nonaktifkan</button>`
          : `<button class="btn-activate text-primary hover:underline">Aktifkan</button>`
      }
      <button class="btn-delete text-gray-500 hover:text-red-600 hover:underline">
        Hapus
      </button>
    </td>

  `;

  return tr;
}

// =====================
// FETCH ALL BANNERS
// =====================
async function fetchBanners() {
  try {
    const res = await fetch(`${BASE_URL}/admin/banner`, {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || "Gagal mengambil banner");
    } 

    const result = await res.json();

    activeTbody.innerHTML = "";
    archiveTbody.innerHTML = "";

    result.data.forEach((banner) => {
      const row = createBannerRow(banner);
      banner.isAktif
        ? activeTbody.appendChild(row)
        : archiveTbody.appendChild(row);
    });
  } catch (err) {
    console.error(err);
    alert("Gagal memuat data banner");
  }
}

// =====================
// AKTIFKAN BANNER (PATCH)
// =====================
archiveTbody.addEventListener("click", async (e) => {
  if (!e.target.classList.contains("btn-activate")) return;

  const button = e.target;
  const row = button.closest("tr");
  const bannerId = row.dataset.id;

  if (!confirm("Aktifkan banner ini?")) return;

  // kunci tombol
  button.disabled = true;
  button.textContent = "Memproses...";

  try {
    const res = await fetch(`${BASE_URL}/admin/banner/${bannerId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${TOKEN}`,
      },
      body: JSON.stringify({ isAktif: true }),
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || "Gagal mengaktifkan banner");
    }

    const result = await res.json();

    row.remove();
    const updatedRow = createBannerRow({ ...result.data, isAktif: true });
    activeTbody.appendChild(updatedRow);
  } catch (err) {
    console.error(err);
    alert(err.message);
    button.disabled = false;
    button.textContent = "Aktifkan";
  }
});

activeTbody.addEventListener("click", async (e) => {
  if (!e.target.classList.contains("btn-deactivate")) return;

  const button = e.target;
  const row = button.closest("tr");
  const bannerId = row.dataset.id;

  if (!confirm("Nonaktifkan banner ini?")) return;

  button.disabled = true;
  button.textContent = "Memproses...";

  try {
    const res = await fetch(`${BASE_URL}/admin/banner/${bannerId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${TOKEN}`,
      },
      body: JSON.stringify({ isAktif: false }),
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || "Gagal menonaktifkan banner");
    }

    const result = await res.json();

    row.remove();
    const updatedRow = createBannerRow({ ...result.data, isAktif: false });
    archiveTbody.appendChild(updatedRow);
  } catch (err) {
    console.error(err);
    alert(err.message);
    button.disabled = false;
    button.textContent = "Nonaktifkan";
  }
});

function handleDeleteBanner(e) {
  if (!e.target.classList.contains("btn-delete")) return;

  const button = e.target;
  const row = button.closest("tr");
  const bannerId = row.dataset.id;

  if (!confirm("Yakin ingin menghapus banner ini?")) return;

  button.disabled = true;
  button.textContent = "Menghapus...";

  fetch(`${BASE_URL}/admin/banner/${bannerId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${TOKEN}`,
    },
  })
    .then(async (res) => {
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Gagal menghapus banner");
      }

      row.remove();
    })
    .catch((err) => {
      console.error(err);
      alert(err.message);
      button.disabled = false;
      button.textContent = "Hapus";
    });
}

activeTbody.addEventListener("click", handleDeleteBanner);
archiveTbody.addEventListener("click", handleDeleteBanner);




// =====================
// INIT
// =====================
document.addEventListener("DOMContentLoaded", () => {
  const btnChooseFile = document.getElementById("btnChooseFile");
  const bannerFile = document.getElementById("bannerFile");
  const previewImage = document.getElementById("previewImage");

  const inputTitle = document.getElementById("inputTitle");
  const inputLink = document.getElementById("inputLink");

  const btnSave = document.getElementById("btnSave");
  const btnPublish = document.getElementById("btnPublish");
  const btnCancel = document.getElementById("btnCancel");


  if (!btnChooseFile || !bannerFile) {
    console.error("Button atau input file tidak ditemukan");
    return;
  }

  // tombol "Pilih File"
  btnChooseFile.addEventListener("click", () => {
    bannerFile.click();
  });

  btnSave.addEventListener("click", () => postBanner(false));     // Arsip
  btnPublish.addEventListener("click", () => postBanner(true));  // Aktif
  btnCancel.addEventListener("click", resetBannerForm);


  // preview setelah file dipilih
  bannerFile.addEventListener("change", () => {
    const file = bannerFile.files[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    if (previewImage) {
      previewImage.style.backgroundImage = `url('${url}')`;
    }
  });

  // fetch banner tetap dipanggil di sini
  fetchBanners();
});

function resetBannerForm() {
  inputTitle.value = "";
  inputLink.value = "";
  bannerFile.value = "";

  previewImage.style.backgroundImage =
    "url('https://via.placeholder.com/600x200')";
}


async function postBanner(isAktif) {
  const title = inputTitle.value.trim();
  const link = inputLink.value.trim();
  const file = bannerFile.files[0];

  if (!title || !file) {
    alert("Judul dan gambar wajib diisi");
    return;
  }

  const formData = new FormData();
  formData.append("judul", title);
  formData.append("gambar", file);
  formData.append("isAktif", isAktif);

  if (link) {
    formData.append("tautan", link);
  }

  try {
    const res = await fetch(`${BASE_URL}/admin/banner`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
      body: formData,
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || "Gagal menyimpan banner");
    }

    const result = await res.json();

    const row = createBannerRow(result.data);
    isAktif
      ? activeTbody.appendChild(row)
      : archiveTbody.appendChild(row);

    resetBannerForm();
  } catch (err) {
    console.error(err);
    alert(err.message);
  }
}





<<<<<<< HEAD
<<<<<<< HEAD
import { requireAdminAuth } from "/src/utils/helpers.js";
import {
  fetchBanners,
  createBanner,
  updateBannerStatus,
  deleteBanner,
} from "../api/banner.js";

requireAdminAuth();
=======
// ELEMENTS
const inputTitle = document.getElementById("inputTitle");
const inputDesc = document.getElementById("inputDesc");
const inputLink = document.getElementById("inputLink");
const bannerFile = document.getElementById("bannerFile");
>>>>>>> integrate-fe-be-jihan
=======
// /src/admin/kelolabanner.js
>>>>>>> adjustment

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

import { requireAdminAuth } from "/src/utils/helpers.js";
requireAdminAuth();


// IMPORT API
import {
  fetchBannersApi,
  createBannerApi,
  updateBannerStatusApi,
  deleteBannerApi
} from "../api/admin/bannerAdmin.js";


// KONFIGURASI DASAR
const BASE_URL = `${API_BASE_URL}`;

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


// ELEMENTS
const activeTbody = document.querySelector('tbody[data-content="active"]');
const archiveTbody = document.querySelector('tbody[data-content="archive"]');

<<<<<<< HEAD
<<<<<<< HEAD
=======
const btnChooseFile = document.getElementById("btnChooseFile");
const btnSave = document.getElementById("btnSave");
const btnPublish = document.getElementById("btnPublish");
const btnCancel = document.getElementById("btnCancel");
=======
>>>>>>> adjustment



<<<<<<< HEAD
>>>>>>> integrate-fe-be-jihan
// =====================
// TAB SWITCH
// =====================
<<<<<<< HEAD
=======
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

// PREVIEW UPDATE
inputTitle.addEventListener("input", () => {
  previewTitle.textContent = inputTitle.value || "Judul Banner";
});

inputDesc.addEventListener("input", () => {
  previewDesc.textContent = inputDesc.value || "Deskripsi banner akan tampil di sini.";
});

btnChooseFile.addEventListener("click", () => bannerFile.click());

bannerFile.addEventListener("change", () => {
  const file = bannerFile.files[0];
  if (!file) return;

  const url = URL.createObjectURL(file);
  previewImage.style.backgroundImage = `url('${url}')`;
});

// TAB SWITCHING
>>>>>>> integrate-fe-be-jihan
=======

// TAB SWITCHING
>>>>>>> adjustment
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

<<<<<<< HEAD
<<<<<<< HEAD
tabs.forEach((t) =>
  t.addEventListener("click", () => activateTab(t.dataset.tab))
);
activateTab("active");

// =====================
// CREATE ROW
// =====================
function createBannerRow(banner) {
=======
tabs.forEach(tab => {
=======
tabs.forEach((tab) => {
>>>>>>> adjustment
  tab.addEventListener("click", () => activateTab(tab.dataset.tab));
});

activateTab("active");


<<<<<<< HEAD
  if (!title || !desc || !start || !end) {
    alert("Lengkapi semua field!");
    return;
  }

  // ambil file dari input bannerFile
  let imageUrl = "https://via.placeholder.com/600x200"; // default
  if (bannerFile.files[0]) {
    imageUrl = URL.createObjectURL(bannerFile.files[0]);
  }

>>>>>>> integrate-fe-be-jihan
=======
// CREATE ROW BANNER
function createBannerRow(banner) {
>>>>>>> adjustment
  const tr = document.createElement("tr");
  tr.className = "border-t border-border-light dark:border-border-dark";
  tr.dataset.id = banner.id;

  const imageUrl = `${BASE_URL}${banner.gambar}`;
  const link = banner.tautan ?? "#";

  tr.innerHTML = `
    <td class="px-4 py-2">
<<<<<<< HEAD
<<<<<<< HEAD
      <div class="w-10 h-10 rounded-lg bg-cover bg-center"
        style="background-image:url('${imageUrl}')"></div>
    </td>
    <td class="px-4 py-2">${banner.judul}</td>
=======
      <div class="bg-center bg-cover rounded-lg w-10 h-10"
           style="background-image:url('${imageUrl}')"></div>
    </td>

    <td class="px-4 py-2 text-sm">${banner.judul}</td>

>>>>>>> adjustment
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


// FETCH ALL BANNERS
async function fetchBanners() {
  try {
    const data = await fetchBannersApi();

    activeTbody.innerHTML = "";
    archiveTbody.innerHTML = "";

    data.forEach((banner) => {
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


// AKTIFKAN BANNER
archiveTbody.addEventListener("click", async (e) => {
  if (!e.target.classList.contains("btn-activate")) return;

  const button = e.target;
  const row = button.closest("tr");
  const bannerId = row.dataset.id;

  if (!confirm("Aktifkan banner ini?")) return;

  button.disabled = true;
  button.textContent = "Memproses...";

  try {
    const result = await updateBannerStatusApi(bannerId, true);

    row.remove();
    const updatedRow = createBannerRow({ ...result, isAktif: true });
    activeTbody.appendChild(updatedRow);
  } catch (err) {
    console.error(err);
    alert(err.message);
    button.disabled = false;
    button.textContent = "Aktifkan";
  }
});


// NONAKTIFKAN BANNER
activeTbody.addEventListener("click", async (e) => {
  if (!e.target.classList.contains("btn-deactivate")) return;

  const button = e.target;
  const row = button.closest("tr");
  const bannerId = row.dataset.id;

  if (!confirm("Nonaktifkan banner ini?")) return;

  button.disabled = true;
  button.textContent = "Memproses...";

  try {
    const result = await updateBannerStatusApi(bannerId, false);

    row.remove();
    const updatedRow = createBannerRow({ ...result, isAktif: false });
    archiveTbody.appendChild(updatedRow);
  } catch (err) {
    console.error(err);
    alert(err.message);
    button.disabled = false;
    button.textContent = "Nonaktifkan";
  }
});


// DELETE BANNER
function handleDeleteBanner(e) {
  if (!e.target.classList.contains("btn-delete")) return;

  const button = e.target;
  const row = button.closest("tr");
  const bannerId = row.dataset.id;

  if (!confirm("Yakin ingin menghapus banner ini?")) return;

  button.disabled = true;
  button.textContent = "Menghapus...";

  deleteBannerApi(bannerId)
    .then(() => row.remove())
    .catch((err) => {
      console.error(err);
      alert(err.message);
      button.disabled = false;
      button.textContent = "Hapus";
    });
}

activeTbody.addEventListener("click", handleDeleteBanner);
archiveTbody.addEventListener("click", handleDeleteBanner);


// INIT
document.addEventListener("DOMContentLoaded", () => {
  window.btnChooseFile = document.getElementById("btnChooseFile");
  window.bannerFile = document.getElementById("bannerFile");
  window.previewImage = document.getElementById("previewImage");

  window.inputTitle = document.getElementById("inputTitle");
  window.inputLink = document.getElementById("inputLink");

  const btnSave = document.getElementById("btnSave");
  const btnPublish = document.getElementById("btnPublish");
  const btnCancel = document.getElementById("btnCancel");

  btnChooseFile.addEventListener("click", () => bannerFile.click());
  btnSave.addEventListener("click", () => postBanner(false));
  btnPublish.addEventListener("click", () => postBanner(true));
  btnCancel.addEventListener("click", resetBannerForm);

  bannerFile.addEventListener("change", () => {
    const file = bannerFile.files[0];
    if (!file) return;
    previewImage.style.backgroundImage = `url('${URL.createObjectURL(file)}')`;
  });

  fetchBanners();
});


// FORM HANDLER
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
  if (link) formData.append("tautan", link);

  try {
    const result = await createBannerApi(formData);

    const row = createBannerRow(result);
    isAktif
      ? activeTbody.appendChild(row)
      : archiveTbody.appendChild(row);

<<<<<<< HEAD
// =====================
// ACTIONS
// =====================
async function handleStatusChange(e, isAktif) {
  const row = e.target.closest("tr");
  const id = row.dataset.id;

  await updateBannerStatus(id, isAktif);
  await renderBanners();
}

async function handleDelete(e) {
  const row = e.target.closest("tr");
  const id = row.dataset.id;

  if (!confirm("Hapus banner ini?")) return;
  await deleteBanner(id);
  row.remove();
}

activeTbody.addEventListener("click", (e) => {
  if (e.target.classList.contains("btn-deactivate"))
    handleStatusChange(e, false);
  if (e.target.classList.contains("btn-delete")) handleDelete(e);
});

archiveTbody.addEventListener("click", (e) => {
  if (e.target.classList.contains("btn-activate"))
    handleStatusChange(e, true);
  if (e.target.classList.contains("btn-delete")) handleDelete(e);
});

// =====================
// CREATE
// =====================
async function postBanner(isAktif) {
  const formData = new FormData();
  formData.append("judul", inputTitle.value);
  formData.append("gambar", bannerFile.files[0]);
  formData.append("isAktif", isAktif);

  if (inputLink.value) {
    formData.append("tautan", inputLink.value);
=======
      <div class="bg-center bg-cover rounded-lg w-10 h-10" style="background-image: url('${imageUrl}');"></div>
    </td>
    <td class="px-4 py-2 text-sm">${title}</td>
    <td class="px-4 py-2 text-sm">${start} - ${end}</td>
    <td class="px-4 py-2">${statusHTML}</td>
    <td class="px-4 py-2 text-sm font-bold">
      <a href="#" class="hover:text-primary">${type === "active" ? "Edit" : "View"}</a>
    </td>
  `;

  if (type === "active") activeTbody.appendChild(tr);
  else archiveTbody.appendChild(tr);

  attachRowListeners(tr);
  resetForm();
}




btnSave.addEventListener("click", () => addBanner("archive"));
btnPublish.addEventListener("click", () => addBanner("active"));
btnCancel.addEventListener("click", resetForm);

// =====================
// RESET FORM
// =====================
function resetForm() {
  inputTitle.value = "";
  inputDesc.value = "";
  inputLink.value = "";
  document.getElementById("startDate").value = "";
  document.getElementById("endDate").value = "";

  previewTitle.textContent = "Judul Banner";
  previewDesc.textContent = "Deskripsi banner akan tampil di sini.";
  previewImage.style.backgroundImage = "url('https://via.placeholder.com/600x200')";
}

// =====================
// ATTACH ROW LISTENERS (DINAMIS)
// =====================
function attachRowListeners(row) {
  const actionLink = row.querySelector("td:last-child a");

  if (actionLink.textContent === "Edit") {
    actionLink.addEventListener("click", (e) => {
      e.preventDefault();
      currentEditingRow = row;

      const oldTitle = row.children[1].textContent;
      const oldSchedule = row.children[2].textContent;
      const [oldStart, oldEnd] = oldSchedule.split(" - ");

      editTitle.value = oldTitle;
      editStart.value = oldStart;
      editEnd.value = oldEnd;
      editStatus.value = "active";

      editModal.classList.remove("hidden");
    });
  } else {
    actionLink.addEventListener("click", (e) => {
      e.preventDefault();

      viewTitle.textContent = row.children[1].textContent;
      viewSchedule.textContent = row.children[2].textContent;
      viewStatus.textContent = "Arsip";

      viewModal.classList.remove("hidden");
    });
  }
}

// =====================
// EDIT MODAL
// =====================
let currentEditingRow = null;

editCancel.addEventListener("click", () => editModal.classList.add("hidden"));

editSave.addEventListener("click", () => {
  const title = editTitle.value.trim();
  const start = editStart.value;
  const end = editEnd.value;
  const status = editStatus.value;

  if (!title || !start || !end) {
    alert("Lengkapi semua field!");
    return;
>>>>>>> integrate-fe-be-jihan
=======
    resetBannerForm();
  } catch (err) {
    console.error(err);
    alert(err.message);
>>>>>>> adjustment
  }
}
<<<<<<< HEAD

<<<<<<< HEAD
// =====================
// INIT
// =====================
document.addEventListener("DOMContentLoaded", renderBanners);
=======
  currentEditingRow.children[1].textContent = title;
  currentEditingRow.children[2].textContent = `${start} - ${end}`;
  currentEditingRow.children[3].innerHTML = newStatusHTML;

  const actionCell = currentEditingRow.children[4];

  if (status === "archive") {
    actionCell.innerHTML = `<a href="#" class="hover:text-primary">View</a>`;
    archiveTbody.appendChild(currentEditingRow);
  } else {
    actionCell.innerHTML = `<a href="#" class="hover:text-primary">Edit</a>`;
    activeTbody.appendChild(currentEditingRow);
  }

  // attach listener baru
  attachRowListeners(currentEditingRow);

  editModal.classList.add("hidden");
});

// =====================
// VIEW MODAL
// =====================
viewClose.addEventListener("click", () => viewModal.classList.add("hidden"));

// attach listener untuk row awal di tabel
document.querySelectorAll("tbody tr").forEach(attachRowListeners);
>>>>>>> integrate-fe-be-jihan
=======
>>>>>>> adjustment

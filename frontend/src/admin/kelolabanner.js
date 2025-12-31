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

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// =====================
// ELEMENTS
// =====================
const activeTbody = document.querySelector('tbody[data-content="active"]');
const archiveTbody = document.querySelector('tbody[data-content="archive"]');

<<<<<<< HEAD
=======
const btnChooseFile = document.getElementById("btnChooseFile");
const btnSave = document.getElementById("btnSave");
const btnPublish = document.getElementById("btnPublish");
const btnCancel = document.getElementById("btnCancel");

// MODAL ELEMENTS
const editModal = document.getElementById("editModal");
const editTitle = document.getElementById("editTitle");
const editStart = document.getElementById("editStart");
const editEnd = document.getElementById("editEnd");
const editStatus = document.getElementById("editStatus");
const editCancel = document.getElementById("editCancel");
const editSave = document.getElementById("editSave");

const viewModal = document.getElementById("viewModal");
const viewTitle = document.getElementById("viewTitle");
const viewSchedule = document.getElementById("viewSchedule");
const viewStatus = document.getElementById("viewStatus");
const viewClose = document.getElementById("viewClose");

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
const tabs = document.querySelectorAll(".tab-btn");
const contents = document.querySelectorAll(".tab-content");

function activateTab(name) {
  tabs.forEach((t) => {
    t.classList.toggle("border-primary", t.dataset.tab === name);
    t.classList.toggle("text-primary", t.dataset.tab === name);
    t.classList.toggle("font-bold", t.dataset.tab === name);
  });

  contents.forEach((c) => {
    c.style.display =
      c.dataset.content === name ? "table-row-group" : "none";
  });
}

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
  tab.addEventListener("click", () => activateTab(tab.dataset.tab));
});

activateTab("active");

// =====================
// ADD BANNER
// =====================
function addBanner(type) {
  const title = inputTitle.value.trim();
  const desc = inputDesc.value.trim();
  const link = inputLink.value.trim() || "#";
  const start = document.getElementById("startDate").value;
  const end = document.getElementById("endDate").value;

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
  const tr = document.createElement("tr");
  tr.dataset.id = banner.id;

  const imageUrl = `${API_BASE_URL}${banner.gambar}`;

  const statusClass =
    "min-w-[84px] inline-block rounded-full px-4 py-1 text-sm text-center font-semibold";

  const statusHTML =
    type === "active"
      ? `<span class="${statusClass} bg-green-100 text-green-800">Aktif</span>`
      : `<span class="${statusClass} bg-gray-200 text-gray-800">Arsip</span>`;

  tr.innerHTML = `
    <td class="px-4 py-2">
<<<<<<< HEAD
      <div class="w-10 h-10 rounded-lg bg-cover bg-center"
        style="background-image:url('${imageUrl}')"></div>
    </td>
    <td class="px-4 py-2">${banner.judul}</td>
    <td class="px-4 py-2">
      <span class="px-4 py-1 rounded-full text-sm ${
        banner.isAktif
          ? "bg-green-100 text-green-800"
          : "bg-gray-200 text-gray-800"
      }">
        ${banner.isAktif ? "Aktif" : "Arsip"}
      </span>
    </td>
    <td class="px-4 py-2">
      ${
        banner.tautan
          ? `<a href="${banner.tautan}" target="_blank">Lihat</a>`
          : "-"
      }
    </td>
    <td class="px-4 py-2 flex gap-2">
      ${
        banner.isAktif
          ? `<button class="btn-deactivate">Nonaktifkan</button>`
          : `<button class="btn-activate">Aktifkan</button>`
      }
      <button class="btn-delete">Hapus</button>
    </td>
  `;

  return tr;
}

// =====================
// RENDER
// =====================
async function renderBanners() {
  const data = await fetchBanners();
  activeTbody.innerHTML = "";
  archiveTbody.innerHTML = "";

  data.forEach((banner) => {
    const row = createBannerRow(banner);
    banner.isAktif
      ? activeTbody.appendChild(row)
      : archiveTbody.appendChild(row);
  });
}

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
  }

  await createBanner(formData);
  resetBannerForm();
  renderBanners();
}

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

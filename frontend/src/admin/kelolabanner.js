import { requireAdminAuth } from "/src/utils/helpers.js";
import {
  fetchBanners,
  createBanner,
  updateBannerStatus,
  deleteBanner,
} from "../api/banner.js";

requireAdminAuth();

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// =====================
// ELEMENTS
// =====================
const activeTbody = document.querySelector('tbody[data-content="active"]');
const archiveTbody = document.querySelector('tbody[data-content="archive"]');

// =====================
// TAB SWITCH
// =====================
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

tabs.forEach((t) =>
  t.addEventListener("click", () => activateTab(t.dataset.tab))
);
activateTab("active");

// =====================
// CREATE ROW
// =====================
function createBannerRow(banner) {
  const tr = document.createElement("tr");
  tr.dataset.id = banner.id;

  const imageUrl = `${API_BASE_URL}${banner.gambar}`;

  tr.innerHTML = `
    <td class="px-4 py-2">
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
  }

  await createBanner(formData);
  resetBannerForm();
  renderBanners();
}

// =====================
// INIT
// =====================
document.addEventListener("DOMContentLoaded", renderBanners);

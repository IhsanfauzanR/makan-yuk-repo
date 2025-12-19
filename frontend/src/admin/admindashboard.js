import {
  fetchMenu,
  createMenu,
  updateMenu,
  deleteMenu
} from "../api/menu.js";

import { fetchKategori } from "../api/kategori.js";

/* ======================
   DROPDOWN PROFIL (JANGAN DIUBAH)
====================== */
const avatar = document.getElementById("adminAvatar");
const dropdown = document.getElementById("profileDropdown");

let dropdownTimer;
avatar.addEventListener("mouseenter", () => {
  dropdownTimer = setTimeout(() => dropdown.classList.remove("hidden"), 200);
});
avatar.addEventListener("mouseleave", () => clearTimeout(dropdownTimer));
dropdown.addEventListener("mouseenter", () => clearTimeout(dropdownTimer));
dropdown.addEventListener("mouseleave", () => dropdown.classList.add("hidden"));

/* ======================
   ELEMENT
====================== */
const grid = document.getElementById("menuGrid");

const btnTambahMenu = document.getElementById("btnTambahMenu");
const modalTambahMenu = document.getElementById("modalTambahMenu");
const closeTambahMenu = document.getElementById("closeTambahMenu");
const saveTambahMenu = document.getElementById("saveTambahMenu");

const modalEditMenu = document.getElementById("modalEditMenu");
const closeEditMenu = document.getElementById("closeEditMenu");
const saveEditMenu = document.getElementById("saveEditMenu");

let editId = null;

// ⬇️ DROPDOWN KATEGORI
const menuKategori = document.getElementById("menuKategori");
const editKategori = document.getElementById("editKategori");

// ⬇️ CHECKBOX FAVORIT
const menuFavorit = document.getElementById("menuFavorit");
const editFavorit = document.getElementById("editFavorit");

/* ======================
   LOAD KATEGORI KE DROPDOWN
====================== */
async function loadKategoriDropdown() {
  const data = await fetchKategori();

  menuKategori.innerHTML = `<option value="">Pilih Kategori</option>`;
  editKategori.innerHTML = `<option value="">Pilih Kategori</option>`;

  data.forEach(kat => {
    const opt1 = document.createElement("option");
    opt1.value = kat.id;
    opt1.textContent = kat.nama_kategori;

    const opt2 = opt1.cloneNode(true);

    menuKategori.appendChild(opt1);
    editKategori.appendChild(opt2);
  });
}

/* ======================
   RENDER MENU (TIDAK DIUBAH, HANYA RAPAPI)
====================== */
async function renderMenu() {
  const data = await fetchMenu();
  grid.innerHTML = "";

  if (!data.length) {
    grid.innerHTML = "<p class='text-gray-500'>Belum ada menu</p>";
    return;
  }

  data.forEach(menu => {
    const imageUrl =
      menu.media && menu.media.length
        ? `http://localhost:5000${menu.media[0].url}`
        : "";

    const card = document.createElement("div");
    card.className =
      "relative bg-white rounded-xl shadow-sm overflow-hidden flex flex-col";

    card.innerHTML = `
      <div class="absolute top-3 right-3 flex gap-2 z-10">
        <button class="btn-edit bg-primary text-white text-xs px-3 py-1 rounded"
          data-id="${menu.id}">
          Edit
        </button>
        <button class="btn-delete bg-red-500 text-white text-xs px-3 py-1 rounded"
          data-id="${menu.id}">
          Hapus
        </button>
      </div>

      <div class="h-48 w-full overflow-hidden">
        ${
          imageUrl
            ? `<img src="${imageUrl}" class="w-full h-full object-cover" />`
            : ""
        }
      </div>

      <div class="p-4 flex flex-col gap-2">
        <p class="font-bold text-lg">${menu.nama_menu}</p>
        <p class="text-sm text-gray-600">${menu.deskripsi ?? "-"}</p>
        <p class="font-bold">Rp${menu.harga}</p>
      </div>
    `;

    grid.appendChild(card);
  });

  bindActions();
}

/* ======================
   TAMBAH MENU
====================== */
btnTambahMenu.onclick = () => modalTambahMenu.classList.remove("hidden");
closeTambahMenu.onclick = () => modalTambahMenu.classList.add("hidden");

saveTambahMenu.onclick = async () => {
  const fd = new FormData();
  fd.append("nama_menu", menuNama.value);
  fd.append("deskripsi", menuDeskripsi.value);
  fd.append("harga", menuHarga.value);
  fd.append("kategori_id", menuKategori.value); // ✅
  fd.append("is_terfavorit", menuFavorit.checked); // ✅
  fd.append("foto", menuGambarFile.files[0]); // ✅

  await createMenu(fd);

  modalTambahMenu.classList.add("hidden");
  renderMenu();
};

/* ======================
   EDIT & DELETE
====================== */
function bindActions() {
  document.querySelectorAll(".btn-edit").forEach(btn => {
    btn.onclick = async () => {
      editId = btn.dataset.id;

      const menu = (await fetchMenu()).find(m => m.id == editId);

      editNama.value = menu.nama_menu;
      editDeskripsi.value = menu.deskripsi;
      editHarga.value = menu.harga;
      editKategori.value = menu.kategori_id; // ✅
      editFavorit.checked = menu.is_terfavorit; // ✅

      modalEditMenu.classList.remove("hidden");
    };
  });

  document.querySelectorAll(".btn-delete").forEach(btn => {
    btn.onclick = async () => {
      if (!confirm("Hapus menu ini?")) return;
      await deleteMenu(btn.dataset.id);
      renderMenu();
    };
  });
}

/* ======================
   EDIT MENU
====================== */
closeEditMenu.onclick = () => modalEditMenu.classList.add("hidden");

saveEditMenu.onclick = async () => {
  const fd = new FormData();
  fd.append("nama_menu", editNama.value);
  fd.append("deskripsi", editDeskripsi.value);
  fd.append("harga", editHarga.value);
  fd.append("kategori_id", editKategori.value); // ✅
  fd.append("is_terfavorit", editFavorit.checked); // ✅

  if (editGambarFile.files[0]) {
    fd.append("foto", editGambarFile.files[0]);
  }

  await updateMenu(editId, fd);
  modalEditMenu.classList.add("hidden");
  renderMenu();
};

/* ======================
   INIT
====================== */
document.addEventListener("DOMContentLoaded", () => {
  loadKategoriDropdown();
  renderMenu();
});

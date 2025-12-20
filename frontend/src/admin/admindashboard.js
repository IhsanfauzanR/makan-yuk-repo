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

/* FORM INPUT */
const menuNama = document.getElementById("menuNama");
const menuDeskripsi = document.getElementById("menuDeskripsi");
const menuHarga = document.getElementById("menuHarga");
const menuGambarFile = document.getElementById("menuGambarFile");
const menuKategori = document.getElementById("menuKategori");
const menuFavorit = document.getElementById("menuFavorit");

const editNama = document.getElementById("editNama");
const editDeskripsi = document.getElementById("editDeskripsi");
const editHarga = document.getElementById("editHarga");
const editGambarFile = document.getElementById("editGambarFile");
const editKategori = document.getElementById("editKategori");
const editFavorit = document.getElementById("editFavorit");

let editId = null;

/* ======================
   HELPER RUPIAH
====================== */
function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0
  }).format(value);
}

function cleanRupiah(value) {
  return value.replace(/[^0-9]/g, "");
}

/* ======================
   INPUT HARGA (AMAN)
====================== */
[menuHarga, editHarga].forEach(input => {
  if (!input) return;

  input.addEventListener("input", e => {
    e.target.value = e.target.value.replace(/[^0-9]/g, "");
  });

  input.addEventListener("blur", e => {
    if (e.target.value) {
      e.target.value = formatRupiah(e.target.value);
    }
  });
});

/* ======================
   LOAD KATEGORI
====================== */
async function loadKategori() {
  const data = await fetchKategori();

  [menuKategori, editKategori].forEach(select => {
    select.innerHTML = `<option value="">Pilih Kategori</option>`;
    data.forEach(k => {
      const opt = document.createElement("option");
      opt.value = k.id;
      opt.textContent = k.nama_kategori;
      select.appendChild(opt);
    });
  });
}

/* ======================
   RENDER MENU
====================== */
async function renderMenu() {
  const data = await fetchMenu();
  grid.innerHTML = "";

  if (!data.length) {
    grid.innerHTML = "<p class='text-gray-500'>Belum ada menu</p>";
    return;
  }

  data.forEach(menu => {
    const imageUrl = menu.media?.length
      ? `http://localhost:5000${menu.media[0].url}`
      : "";

    const card = document.createElement("div");
    card.className =
      "relative bg-white rounded-xl shadow-sm overflow-hidden flex flex-col";

    card.innerHTML = `
      <div class="absolute top-3 right-3 flex gap-2 z-10">
        <button class="btn-edit bg-primary text-white text-xs px-3 py-1 rounded"
          data-id="${menu.id}">Edit</button>
        <button class="btn-delete bg-red-500 text-white text-xs px-3 py-1 rounded"
          data-id="${menu.id}">Hapus</button>
      </div>

      <div class="h-48 overflow-hidden">
        ${imageUrl ? `<img src="${imageUrl}" class="w-full h-full object-cover" />` : ""}
      </div>

      <div class="p-4">
        <p class="font-bold text-lg">${menu.nama_menu}</p>
        <p class="text-sm text-gray-600">${menu.deskripsi ?? "-"}</p>
        <p class="font-bold">${formatRupiah(menu.harga)}</p>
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
  fd.append("harga", cleanRupiah(menuHarga.value));
  fd.append("kategori_id", menuKategori.value);
  fd.append("is_terfavorit", menuFavorit.checked);

  if (menuGambarFile.files[0]) {
    fd.append("foto", menuGambarFile.files[0]);
  }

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
      editHarga.value = formatRupiah(menu.harga);
      editKategori.value = menu.kategori_id;
      editFavorit.checked = menu.is_terfavorit;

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
   UPDATE MENU
====================== */
closeEditMenu.onclick = () => modalEditMenu.classList.add("hidden");

saveEditMenu.onclick = async () => {
  const fd = new FormData();

  fd.append("nama_menu", editNama.value);
  fd.append("deskripsi", editDeskripsi.value);
  fd.append("harga", cleanRupiah(editHarga.value));
  fd.append("kategori_id", editKategori.value);
  fd.append("is_terfavorit", editFavorit.checked);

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
loadKategori();
renderMenu();

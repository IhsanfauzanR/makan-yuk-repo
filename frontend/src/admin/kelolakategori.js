import {
  fetchKategori,
  createKategori,
  updateKategori,
  deleteKategori
} from "../api/kategori.js";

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
const input = document.getElementById("inputKategori");
const btnTambah = document.getElementById("btnTambahKategori");
const list = document.getElementById("listKategori");

let editId = null;

/* ======================
   RENDER
====================== */
async function renderKategori() {
  const data = await fetchKategori();
  list.innerHTML = "";

  if (!data.length) {
    list.innerHTML =
      "<p class='text-sm text-gray-500'>Belum ada kategori</p>";
    return;
  }

  data.forEach(kat => {
    const item = document.createElement("div");
    item.className =
      "flex justify-between items-center border border-border-light px-4 py-2 rounded-lg";

    item.innerHTML = `
      <span class="font-medium">${kat.nama_kategori}</span>
      <div class="flex gap-2">
        <button class="btn-edit" data-id="${kat.id}" data-nama="${kat.nama_kategori}">
          <span class="material-symbols-outlined text-base">edit</span>
        </button>
        <button class="btn-delete" data-id="${kat.id}">
          <span class="material-symbols-outlined text-base text-red-500">delete</span>
        </button>
      </div>
    `;

    list.appendChild(item);
  });

  bindActions();
}

/* ======================
   CREATE / UPDATE
====================== */
btnTambah.onclick = async () => {
  const nama = input.value.trim();
  if (!nama) return alert("Nama kategori tidak boleh kosong");

  if (editId) {
    await updateKategori(editId, { nama_kategori: nama });
    editId = null;
    btnTambah.textContent = "+ Tambah Kategori";
  } else {
    await createKategori({ nama_kategori: nama });
  }

  input.value = "";
  renderKategori();
};

/* ======================
   ACTIONS
====================== */
function bindActions() {
  document.querySelectorAll(".btn-edit").forEach(btn => {
    btn.onclick = () => {
      editId = btn.dataset.id;
      input.value = btn.dataset.nama;
      btnTambah.textContent = "Update Kategori";
    };
  });

  document.querySelectorAll(".btn-delete").forEach(btn => {
    btn.onclick = async () => {
      if (!confirm("Yakin hapus kategori ini?")) return;
      await deleteKategori(btn.dataset.id);
      renderKategori();
    };
  });
}

/* ======================
   INIT
====================== */
renderKategori();
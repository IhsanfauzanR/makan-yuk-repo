import {
  fetchVouchersApi,
  createVoucherApi,
  deleteVoucherApi
} from "../api/admin/voucherAdmin.js";


// ===============================
// CONFIG
// ===============================
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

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

// ===============================
// TAB SWITCH
// ===============================
const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.tab;

    tabButtons.forEach(b => {
      b.classList.remove("border-primary", "font-bold");
      b.classList.add("border-transparent");
    });

    btn.classList.add("border-primary", "font-bold");

    tabContents.forEach(c => c.classList.add("hidden"));
    document
      .querySelector(`.tab-content[data-content="${target}"]`)
      .classList.remove("hidden");
  });
});

// ===============================
// LOAD VOUCHER
// ===============================
async function loadVouchers() {
  try {
    const data = await fetchVouchersApi();

    tabContents.forEach(t => (t.innerHTML = ""));
    data.forEach(v => renderVoucher(v));
  } catch (err) {
    console.error("Gagal load voucher:", err);
    alert(err.message);
  }
}


// ===============================
// FORMAT DATE
// ===============================
function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// ===============================
// RENDER CARD
// ===============================
function renderVoucher(v) {
  const now = new Date();
  const start = new Date(v.tanggal_mulai);
  const end = new Date(v.tanggal_selesai);

  let status = "expired";
  if (now < start) status = "upcoming";
  else if (now >= start && now <= end) status = "active";

  const color = {
    active: "bg-green-500",
    upcoming: "bg-orange-400",
    expired: "bg-gray-400",
  };

  const imageUrl = v.image
    ? `${BASE_URL}${v.image}`
    : "https://via.placeholder.com/400x300?text=Voucher";

  const deleteBtn =
    status === "expired"
      ? `<button 
          class="btn-delete absolute right-4 bottom-4 px-4 py-1.5 bg-red-500 text-white text-sm rounded-full"
          data-id="${v.id}">
          Hapus
        </button>`
      : "";

  const card = `
    <div class="p-4 voucher-card">
      <div class="flex bg-white rounded-xl shadow overflow-hidden">

        <div class="w-48 h-36 bg-cover bg-center"
          style="background-image:url('${imageUrl}')">
        </div>

        <div class="flex-1 p-4 relative">
          <div class="flex items-center gap-2 mb-1">
            <span class="w-2.5 h-2.5 rounded-full ${color[status]}"></span>
            <span class="text-sm capitalize text-gray-600">${status}</span>
          </div>

          <h3 class="text-lg font-bold">${v.deskripsi}</h3>
          <p class="text-primary font-bold">${v.diskon}% Off</p>

          <p class="text-sm text-gray-500">
            Mulai: ${formatDate(v.tanggal_mulai)} <br>
            Berakhir: ${formatDate(v.tanggal_selesai)}
          </p>

          ${deleteBtn}
        </div>
      </div>
    </div>
  `;

  document
    .querySelector(`.tab-content[data-content="${status}"]`)
    .insertAdjacentHTML("beforeend", card);
}

// ===============================
// DELETE (EXPIRED ONLY)
// ===============================
document.addEventListener("click", async e => {
  if (e.target.classList.contains("btn-delete")) {
    const id = e.target.dataset.id;

    if (!confirm("Yakin ingin menghapus voucher ini?")) return;

    try {
      await deleteVoucherApi(id);
      loadVouchers();
    } catch (err) {
      console.error("Delete error:", err);
      alert(err.message);
    }

      }
});

// ===============================
// MODAL TAMBAH VOUCHER
// ===============================
const btnAdd = document.getElementById("btnAddVoucher");
const modalAdd = document.getElementById("modalAddVoucher");
const cancelAdd = document.getElementById("cancelAdd");
const saveAdd = document.getElementById("saveAdd");

btnAdd.addEventListener("click", () =>
  modalAdd.classList.remove("hidden")
);
cancelAdd.addEventListener("click", () =>
  modalAdd.classList.add("hidden")
);

// ===============================
// CREATE VOUCHER (POST) 
// ===============================
saveAdd.addEventListener("click", async () => {
  const deskripsi = document.getElementById("newName").value;
  const diskon = document.getElementById("newPromo").value;
  const mulai = document.getElementById("newStart").value;
  const selesai = document.getElementById("newEnd").value;
  const image = document.getElementById("newImage").files[0];

  if (!deskripsi || !diskon || !mulai || !selesai) {
    alert("Lengkapi semua data voucher");
    return;
  }

  const fd = new FormData();
  fd.append("deskripsi", deskripsi);
  fd.append("diskon", diskon);
  fd.append("tanggal_mulai", mulai);
  fd.append("tanggal_selesai", selesai);
  if (image) fd.append("image", image);

  try {
    await createVoucherApi(fd);

    modalAdd.classList.add("hidden");
    loadVouchers();

    document.getElementById("newName").value = "";
    document.getElementById("newPromo").value = "";
    document.getElementById("newStart").value = "";
    document.getElementById("newEnd").value = "";
    document.getElementById("newImage").value = "";

  } catch (err) {
    console.error("Error create voucher:", err);
    alert(err.message);
  }

});

// ===============================
// INIT
// ===============================
document.addEventListener("DOMContentLoaded", loadVouchers);

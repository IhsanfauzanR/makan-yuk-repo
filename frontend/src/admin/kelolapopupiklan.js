// ===============================
// CONFIG
// ===============================
const BASE_URL =
    import.meta.env.VITE_API_BASE_URL;

// ===============================
// LOAD POPUP IKLAN
// ===============================
async function loadPopupIklan() {
    try {
        const res = await fetch(`${BASE_URL}/popupiklan`);
        const json = await res.json();

        if (!json.status) return;

        const container = document.getElementById("popupList");
        container.innerHTML = "";

        json.data.forEach(p => renderPopup(p));
    } catch (err) {
        console.error("Gagal load popup iklan:", err);
    }
}

// ===============================
// RENDER CARD
// ===============================
function renderPopup(p) {
    const imageUrl = p.gambar ?
        `${BASE_URL}${p.gambar}` :
        "https://via.placeholder.com/400x300?text=Popup+Iklan";

    const card = `
    <div class="bg-white rounded-xl shadow p-4 relative">
      <img 
        src="${imageUrl}" 
        class="w-full h-40 object-cover rounded-lg mb-3"
      />

      <h3 class="text-lg font-bold">${p.judul}</h3>

      <button 
        class="btn-delete absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded text-sm"
        data-id="${p.id}">
        Hapus
      </button>
    </div>
  `;

    document
        .getElementById("popupList")
        .insertAdjacentHTML("beforeend", card);
}

// ===============================
// DELETE POPUP IKLAN
// ===============================
document.addEventListener("click", async e => {
    if (e.target.classList.contains("btn-delete")) {
        const id = e.target.dataset.id;

        if (!confirm("Yakin ingin menghapus popup iklan ini?")) return;

        try {
            const res = await fetch(`${BASE_URL}/popupiklan/${id}`, {
                method: "DELETE",
            });

            const json = await res.json();

            if (json.status) {
                loadPopupIklan();
            } else {
                alert("Gagal menghapus popup iklan");
            }
        } catch (err) {
            console.error("Delete error:", err);
        }
    }
});

// ===============================
// MODAL TAMBAH POPUP IKLAN
// ===============================
const btnAdd = document.getElementById("btnAddPopup");
const modalAdd = document.getElementById("modalAddPopup");
const cancelAdd = document.getElementById("cancelAdd");
const saveAdd = document.getElementById("saveAdd");

btnAdd ? .addEventListener("click", () =>
    modalAdd.classList.remove("hidden")
);

cancelAdd ? .addEventListener("click", () =>
    modalAdd.classList.add("hidden")
);

// ===============================
// CREATE POPUP IKLAN (POST)
// ===============================
saveAdd ? .addEventListener("click", async() => {
    const judul = document.getElementById("newJudul").value;
    const gambar = document.getElementById("newImage").files[0];

    if (!judul || !gambar) {
        alert("Judul dan gambar wajib diisi");
        return;
    }

    const fd = new FormData();
    fd.append("judul", judul);
    fd.append("gambar", gambar);
    fd.append("admin_id", 1); // sementara hardcode

    try {
        const res = await fetch(`${BASE_URL}/popupiklan`, {
            method: "POST",
            body: fd,
        });

        const json = await res.json();

        if (json.status) {
            modalAdd.classList.add("hidden");
            loadPopupIklan();

            document.getElementById("newJudul").value = "";
            document.getElementById("newImage").value = "";
        } else {
            alert("Gagal menyimpan popup iklan");
        }
    } catch (err) {
        console.error("Create error:", err);
    }
});

// ===============================
// INIT
// ===============================
document.addEventListener("DOMContentLoaded", loadPopupIklan);
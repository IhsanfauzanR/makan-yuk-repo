import {
    getAllKategori,
    addKategori,
    updateKategori,
    deleteKategori,
} from "../api/kategori.js";

// ================ TAMPILKAN LIST KATEGORI ==================
async function loadKategori() {
    const tableBody = document.getElementById("kategoriTableBody");
    tableBody.innerHTML = "";

    const res = await getAllKategori();

    if (!res.status) {
        alert("Gagal memuat kategori!");
        return;
    }

    res.data.forEach((item) => {
        tableBody.innerHTML += `
            <tr>
                <td>${item.id}</td>
                <td>${item.nama_kategori}</td>
                <td>
                    <button class="editBtn" data-id="${item.id}" data-nama="${item.nama_kategori}">Edit</button>
                    <button class="deleteBtn" data-id="${item.id}">Hapus</button>
                </td>
            </tr>
        `;
    });

    initButtons();
}

// ================ TAMBAH KATEGORI ==================
document.getElementById("addKategoriBtn").addEventListener("click", async () => {
    const nama = document.getElementById("namaKategori").value;

    if (!nama) return alert("Nama kategori tidak boleh kosong!");

    const res = await addKategori(nama);

    if (res.status) {
        alert("Kategori berhasil ditambahkan!");
        loadKategori();
    } else {
        alert(res.message);
    }
});

// ================ EDIT KATEGORI ==================
function initButtons() {
    document.querySelectorAll(".editBtn").forEach((btn) => {
        btn.addEventListener("click", async () => {
            const id = btn.dataset.id;
            const nama = prompt("Edit nama kategori:", btn.dataset.nama);

            if (!nama) return;

            const res = await updateKategori(id, nama);

            if (res.status) {
                alert("Kategori berhasil diedit!");
                loadKategori();
            } else {
                alert(res.message);
            }
        });
    });

    // ================ HAPUS KATEGORI ==================
    document.querySelectorAll(".deleteBtn").forEach((btn) => {
        btn.addEventListener("click", async () => {
            const id = btn.dataset.id;

            if (!confirm("Yakin ingin menghapus kategori ini?")) return;

            const res = await deleteKategori(id);

            if (res.status) {
                alert("Kategori berhasil dihapus!");
                loadKategori();
            } else {
                alert(res.message);
            }
        });
    });
}

// load list pertama kali
loadKategori();

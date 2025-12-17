const BASE_URL = "http://localhost:5000";

// GET semua kategori (ADMIN)
export async function getAllKategori() {
    const token = localStorage.getItem("adminToken");

    const res = await fetch(`${BASE_URL}/admin/kategori`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    return res.json();
}

// TAMBAH kategori
export async function addKategori(nama_kategori) {
    const token = localStorage.getItem("adminToken");

    const res = await fetch(`${BASE_URL}/admin/kategori`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ nama_kategori }),
    });

    return res.json();
}

// EDIT kategori
export async function updateKategori(id, nama_kategori) {
    const token = localStorage.getItem("adminToken");

    const res = await fetch(`${BASE_URL}/admin/kategori/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ nama_kategori }),
    });

    return res.json();
}

// HAPUS kategori
export async function deleteKategori(id) {
    const token = localStorage.getItem("adminToken");

    const res = await fetch(`${BASE_URL}/admin/kategori/${id}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    return res.json();
}

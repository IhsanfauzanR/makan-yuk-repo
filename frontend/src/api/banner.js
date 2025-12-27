// src/api/banner.js
const BASE_URL = "http://localhost:5000/admin/banner";

function getToken() {
  return localStorage.getItem("adminToken");
}

// =====================
// FETCH ALL
// =====================
export async function fetchBanners() {
  const res = await fetch(BASE_URL, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });

  const json = await res.json();
  if (!res.ok) throw new Error(json.error || "Gagal mengambil banner");
  return json.data;
}

// =====================
// CREATE
// =====================
export async function createBanner(formData) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
    body: formData,
  });

  const json = await res.json();
  if (!res.ok) throw new Error(json.error || "Gagal menyimpan banner");
  return json.data;
}

// =====================
// UPDATE STATUS
// =====================
export async function updateBannerStatus(id, isAktif) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify({ isAktif }),
  });

  const json = await res.json();
  if (!res.ok) throw new Error(json.error || "Gagal memperbarui banner");
  return json.data;
}

// =====================
// DELETE
// =====================
export async function deleteBanner(id) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });

  const json = await res.json();
  if (!res.ok) throw new Error(json.error || "Gagal menghapus banner");
  return json;
}

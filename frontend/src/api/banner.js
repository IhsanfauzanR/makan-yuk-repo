// src/api/banner.js
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const BASE_URL = `${API_BASE_URL}/admin/banner`;

function getToken() {
  return localStorage.getItem("adminToken");
}

// =====================
// FETCH ALL BANNERS
// =====================
export async function fetchBannersApi() {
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
// CREATE BANNER
// =====================
export async function createBannerApi(formData) {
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
// UPDATE BANNER (PATCH)
// =====================
export async function updateBannerStatusApi(id, isAktif) {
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
// DELETE BANNER
// =====================
export async function deleteBannerApi(id) {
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

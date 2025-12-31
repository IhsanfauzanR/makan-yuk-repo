// src/api/admin/popupIklanAdmin.js

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const BASE_URL = `${API_BASE_URL}/admin/popupiklan`;

function getToken() {
  return localStorage.getItem("adminToken");
}

// ===============================
// FETCH ALL POPUP IKLAN (ADMIN)
// ===============================
export async function fetchPopupIklanApi() {
  const res = await fetch(BASE_URL, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });

  const json = await res.json();
  if (!res.ok) throw new Error(json.error || "Gagal mengambil popup iklan");
  return json.data;
}

// ===============================
// CREATE POPUP IKLAN
// ===============================
export async function createPopupIklanApi(formData) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
    body: formData,
  });

  const json = await res.json();
  if (!res.ok) throw new Error(json.error || "Gagal menyimpan popup iklan");
  return json.data;
}

// ===============================
// UPDATE POPUP IKLAN 
// ===============================
export async function updatePopupIklanApi(id, payload) {
  const isForm = payload instanceof FormData;

  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${getToken()}`,
      ...(isForm ? {} : { "Content-Type": "application/json" }),
    },
    body: isForm ? payload : JSON.stringify(payload),
  });

  const json = await res.json();
  if (!res.ok) throw new Error(json.error || "Gagal memperbarui popup iklan");
  return json.data;
}



// ===============================
// DELETE POPUP IKLAN
// ===============================
export async function deletePopupIklanApi(id) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });

  const json = await res.json();
  if (!res.ok) throw new Error(json.error || "Gagal menghapus popup iklan");
  return json;
}

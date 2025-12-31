// src/api/admin/voucherAdmin.js

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const BASE_URL = `${API_BASE_URL}/voucher`;

function getToken() {
  return localStorage.getItem("adminToken");
}

// ===============================
// FETCH ALL VOUCHER
// ===============================
export async function fetchVouchersApi() {
  const res = await fetch(BASE_URL, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });

  const json = await res.json();
  if (!res.ok || !json.status) {
    throw new Error(json.error || "Gagal mengambil voucher");
  }

  return json.data;
}

// ===============================
// CREATE VOUCHER
// ===============================
export async function createVoucherApi(formData) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
    body: formData,
  });

  const json = await res.json();
  if (!res.ok || !json.status) {
    throw new Error(json.error || "Gagal menyimpan voucher");
  }

  return json.data;
}

// ===============================
// DELETE VOUCHER
// ===============================
export async function deleteVoucherApi(id) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });

  const json = await res.json();
  if (!res.ok || !json.status) {
    throw new Error(json.error || "Gagal menghapus voucher");
  }

  return json;
}

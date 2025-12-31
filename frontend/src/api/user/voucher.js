// src/api/user/voucher.js
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function fetchVouchers() {
  const res = await fetch(`${BASE_URL}/voucher`);
  const json = await res.json();

  if (!json.status) {
    throw new Error("Gagal mengambil voucher");
  }

  return json.data;
}
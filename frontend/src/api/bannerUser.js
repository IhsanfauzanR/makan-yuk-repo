// src/api/bannerUser.js
const BASE_URL = import.meta.env.VITE_API_BASE_URL;


/**
 * Ambil banner aktif untuk user (homepage)
 * @returns {Array} list banner aktif
 */
export async function fetchActiveBanners() {
  const res = await fetch(`${BASE_URL}/banner/aktif`);
  const json = await res.json();

  if (!res.ok || !json.status) {
    throw new Error(json.message || "Gagal mengambil banner");
  }

  return json.data;
}

// src/api/user/popupIklanUser.js

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

// FETCH ACTIVE POPUP IKLAN 
export async function fetchActivePopupIklan() {
  const res = await fetch(`${BASE_URL}/popupiklan/aktif`);
  const json = await res.json();

  if (!res.ok || json.status === false) {
    throw new Error(json.error || "Gagal memuat popup iklan");
  }

  return json.data;
}

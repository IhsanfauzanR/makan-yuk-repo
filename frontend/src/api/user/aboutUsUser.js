// src/api/aboutUsUser.js
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

// FETCH ABOUT US 
export async function fetchAboutUs() {
  const res = await fetch(`${BASE_URL}/informasi`);
  const json = await res.json();

  if (!res.ok) {
    throw new Error(json.error || "Gagal memuat informasi");
  }

  return json.data;
}

const BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/user`;

// BEST SELLER
export async function fetchBestSeller() {
  const res = await fetch(`${BASE_URL}/menu/best-seller`);
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json.data;
}

// ALL MENU
export async function fetchAllMenu() {
  const res = await fetch(`${BASE_URL}/menu`);
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json.data;
}

// MENU BY KATEGORI
export async function fetchMenuByKategori(kategoriId) {
  const res = await fetch(
    `${BASE_URL}/menu?kategori_id=${kategoriId}`
  );
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json.data;
}

// KATEGORI
export async function fetchKategori() {
  const res = await fetch(`${BASE_URL}/kategori`);
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json.data;
}

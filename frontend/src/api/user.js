const BASE_URL = "http://localhost:5000/user";


// Ambil menu best seller
export async function fetchBestSeller() {
  const res = await fetch(`${BASE_URL}/menu/best-seller`);
  const json = await res.json();

  if (!res.ok) throw new Error(json.message);
  return json.data;
}

// Ambil banner / promo
export async function fetchBanner() {
  const res = await fetch(`${BASE_URL}/banner`);
  const json = await res.json();

  if (!res.ok) throw new Error(json.message);
  return json.data;
}

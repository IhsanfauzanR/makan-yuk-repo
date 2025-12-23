const BASE_URL = "http://localhost:5000/user";

//menu best seller
export async function fetchBestSeller() {
  const res = await fetch(`${BASE_URL}/menu/best-seller`);
  const json = await res.json();

  if (!res.ok) {
    throw new Error(json.message || "Gagal mengambil menu favorit");
  }

  return json.data;
}



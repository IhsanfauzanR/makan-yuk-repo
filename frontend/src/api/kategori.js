const BASE_URL = "http://localhost:5000/admin";

export async function fetchKategori() {
  const res = await fetch(`${BASE_URL}/kategori`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("adminToken")}`
    }
  });

  const json = await res.json();
  console.log("FETCH KATEGORI:", json); // ⬅️ WAJIB

  if (!res.ok) throw new Error(json.message);
  return json.data;
}

/* ======================
   CREATE
====================== */
export async function createKategori(payload) {
  const res = await fetch(`${BASE_URL}/kategori`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`
    },
    body: JSON.stringify(payload)
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data.data;
}

/* ======================
   UPDATE
====================== */
export async function updateKategori(id, payload) {
  const res = await fetch(`${BASE_URL}/kategori/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`
    },
    body: JSON.stringify(payload)
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data.data;
}

/* ======================
   DELETE
====================== */
export async function deleteKategori(id) {
  const res = await fetch(`${BASE_URL}/kategori/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${getToken()}`
    }
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
}
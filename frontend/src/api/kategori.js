const BASE_URL = "http://localhost:5000/admin/kategori";

function getToken() {
  return localStorage.getItem("adminToken");
}

/* ======================
   FETCH
====================== */
export async function fetchKategori() {
  const res = await fetch(BASE_URL, {
    headers: {
      Authorization: `Bearer ${getToken()}`
    }
  });

  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json.data;
}

/* ======================
   CREATE
====================== */
export async function createKategori(payload) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`
    },
    body: JSON.stringify(payload)
  });

  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json.data;
}

/* ======================
   UPDATE
====================== */
export async function updateKategori(id, payload) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`
    },
    body: JSON.stringify(payload)
  });

  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json.data;
}

/* ======================
   DELETE
====================== */
export async function deleteKategori(id) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${getToken()}`
    }
  });

  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json;
}
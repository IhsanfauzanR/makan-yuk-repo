// src/api/aboutus.js
const BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/admin/informasi`;

function getToken() {
  return localStorage.getItem("adminToken");
}

// FETCH
export async function fetchInformasi() {
  const res = await fetch(BASE_URL, {
    headers: {
      Authorization: `Bearer ${getToken()}`
    }
  });

  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json.data;
}

// UPDATE
export async function updateInformasi(formData) {
  const res = await fetch(BASE_URL, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${getToken()}`
    },
    body: formData
  });

  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json.data;
}
